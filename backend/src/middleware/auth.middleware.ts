import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { verifyAccessToken } from "../services/token.service.js";
import { ApiError } from "../utils/httpError.js";

function getBearerToken(request: Request) {
  const authorization = request.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }
  return authorization.replace("Bearer ", "");
}

export function authenticate(request: Request, _response: Response, next: NextFunction) {
  const token = getBearerToken(request);

  if (!token) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, "Authentication required"));
  }

  try {
    request.user = verifyAccessToken(token);
    return next();
  } catch {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, "Invalid access token"));
  }
}

export function requireAdmin(request: Request, _response: Response, next: NextFunction) {
  if (!request.user || request.user.role !== "ADMIN") {
    return next(new ApiError(StatusCodes.FORBIDDEN, "Admin access required"));
  }

  return next();
}
