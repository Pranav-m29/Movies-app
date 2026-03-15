import type { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { env } from "../config/env.js";

let io: Server | null = null;

export function createSocketServer(server: HttpServer) {
  io = new Server(server, {
    cors: {
      origin: env.frontendUrl,
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    socket.on("reviews:join", (reviewId: string) => {
      socket.join(`review:${reviewId}`);
    });

    socket.on("reviews:leave", (reviewId: string) => {
      socket.leave(`review:${reviewId}`);
    });
  });

  return io;
}

export function emitNewComment(reviewId: string, payload: unknown) {
  io?.to(`review:${reviewId}`).emit("comments:new", payload);
}
