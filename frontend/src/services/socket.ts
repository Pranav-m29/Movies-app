import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket() {
  if (socket) {
    return socket;
  }

  const socketUrl = import.meta.env.VITE_SOCKET_URL;
  if (!socketUrl) {
    return null;
  }

  socket = io(socketUrl, {
    transports: ["websocket"]
  });

  return socket;
}
