import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import { env } from "../config/env.js";
import {
  forgotPasswordSchema,
  googleSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema
} from "../models/validators.js";
import { sendPlatformEmail } from "../services/email.service.js";
import { createAccessToken, createRefreshToken, verifyRefreshToken } from "../services/token.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { clearRefreshCookie, REFRESH_COOKIE_NAME, setRefreshCookie } from "../utils/cookies.js";
import { ApiError } from "../utils/httpError.js";

const googleClient = env.googleClientId ? new OAuth2Client(env.googleClientId) : null;

function sanitizeUser(user: {
  id: string;
  username: string;
  email: string;
  avatar: string | null;
  role: "USER" | "ADMIN" | "CRITIC";
  bio: string | null;
}) {
  return {
    ...user,
    avatar: user.avatar ?? "https://i.pravatar.cc/100?img=1"
  };
}

async function createSession(request: Request, response: Response, user: {
  id: string;
  role: "USER" | "ADMIN" | "CRITIC";
  username: string;
  email: string;
  avatar: string | null;
  bio: string | null;
}) {
  const accessToken = createAccessToken({ userId: user.id, role: user.role });
  const refreshToken = createRefreshToken({ userId: user.id, role: user.role });

  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken,
      ipAddress: request.ip,
      userAgent: request.get("user-agent") ?? undefined,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  });

  setRefreshCookie(response, refreshToken);
  return {
    user: sanitizeUser(user),
    accessToken
  };
}

export const register = asyncHandler(async (request, response) => {
  const payload = registerSchema.parse(request.body);

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email: payload.email }, { username: payload.username }]
    }
  });

  if (existingUser) {
    throw new ApiError(StatusCodes.CONFLICT, "Email or username already in use");
  }

  const passwordHash = await bcrypt.hash(payload.password, 10);
  const user = await prisma.user.create({
    data: {
      username: payload.username,
      email: payload.email,
      passwordHash,
      avatar: `https://i.pravatar.cc/100?u=${payload.email}`,
      bio: "New to Neon Stream. Curating a watchlist now."
    }
  });

  const verificationToken = randomBytes(24).toString("hex");
  await prisma.emailVerificationToken.create({
    data: {
      userId: user.id,
      token: verificationToken,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    }
  });

  await sendPlatformEmail(
    user.email,
    "Verify your Neon Stream email",
    `<p>Verify your account by visiting <a href="${env.frontendUrl}/auth?verify=${verificationToken}">this link</a>.</p>`
  );

  response.status(StatusCodes.CREATED).json(await createSession(request, response, user));
});

export const login = asyncHandler(async (request, response) => {
  const payload = loginSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: payload.email } });

  if (!user?.passwordHash) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(payload.password, user.passwordHash);
  if (!passwordMatches) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Invalid email or password");
  }

  response.json(await createSession(request, response, user));
});

export const refresh = asyncHandler(async (request, response) => {
  const token = request.cookies[REFRESH_COOKIE_NAME] as string | undefined;
  if (!token) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Missing refresh token");
  }

  const payload = verifyRefreshToken(token);
  const session = await prisma.session.findUnique({ where: { refreshToken: token } });
  if (!session || session.expiresAt < new Date()) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, "Refresh session expired");
  }

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user) {
    throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
  }

  await prisma.session.delete({ where: { refreshToken: token } });
  response.json(await createSession(request, response, user));
});

export const logout = asyncHandler(async (request, response) => {
  const token = request.cookies[REFRESH_COOKIE_NAME] as string | undefined;
  if (token) {
    await prisma.session.deleteMany({ where: { refreshToken: token } });
  }
  clearRefreshCookie(response);
  response.status(StatusCodes.NO_CONTENT).send();
});

export const googleLogin = asyncHandler(async (request, response) => {
  if (!googleClient || !env.googleClientId) {
    throw new ApiError(StatusCodes.NOT_IMPLEMENTED, "Google login is not configured");
  }

  const payload = googleSchema.parse(request.body);
  const ticket = await googleClient.verifyIdToken({
    idToken: payload.idToken,
    audience: env.googleClientId
  });
  const googlePayload = ticket.getPayload();

  if (!googlePayload?.email) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Google account is missing an email address");
  }

  const user = await prisma.user.upsert({
    where: { email: googlePayload.email },
    update: {
      username: googlePayload.name?.replace(/\s+/g, "") ?? googlePayload.email.split("@")[0],
      avatar: googlePayload.picture,
      emailVerified: true
    },
    create: {
      email: googlePayload.email,
      username: (googlePayload.name?.replace(/\s+/g, "") ?? googlePayload.email.split("@")[0]).slice(0, 30),
      avatar: googlePayload.picture,
      bio: "Signed in with Google.",
      emailVerified: true
    }
  });

  response.json(await createSession(request, response, user));
});

export const verifyEmail = asyncHandler(async (request, response) => {
  const token = String(request.query.token ?? "");
  const verificationToken = await prisma.emailVerificationToken.findUnique({ where: { token } });

  if (!verificationToken || verificationToken.expiresAt < new Date()) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Verification token is invalid or expired");
  }

  await prisma.user.update({
    where: { id: verificationToken.userId },
    data: { emailVerified: true }
  });
  await prisma.emailVerificationToken.delete({ where: { token } });

  response.json({ message: "Email verified successfully" });
});

export const forgotPassword = asyncHandler(async (request, response) => {
  const payload = forgotPasswordSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: payload.email } });

  if (user) {
    const token = randomBytes(24).toString("hex");
    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        token,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000)
      }
    });

    await sendPlatformEmail(
      user.email,
      "Reset your Neon Stream password",
      `<p>Reset your password by opening <a href="${env.frontendUrl}/auth?reset=${token}">this secure link</a>.</p>`
    );
  }

  response.json({ message: "If the account exists, a reset email has been sent." });
});

export const resetPassword = asyncHandler(async (request, response) => {
  const payload = resetPasswordSchema.parse(request.body);
  const resetToken = await prisma.passwordResetToken.findUnique({ where: { token: payload.token } });

  if (!resetToken || resetToken.expiresAt < new Date()) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Reset token is invalid or expired");
  }

  await prisma.user.update({
    where: { id: resetToken.userId },
    data: { passwordHash: await bcrypt.hash(payload.password, 10) }
  });
  await prisma.passwordResetToken.delete({ where: { token: payload.token } });

  response.json({ message: "Password reset successfully" });
});
