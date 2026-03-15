import { useEffect } from "react";
import { getSocket } from "../services/socket";
import type { Comment } from "../utils/types";

export function useRealtimeComments(reviewId: string, onComment: (comment: Comment) => void) {
  useEffect(() => {
    const socket = getSocket();
    if (!socket) {
      return;
    }

    socket.emit("reviews:join", reviewId);
    socket.on("comments:new", onComment);

    return () => {
      socket.emit("reviews:leave", reviewId);
      socket.off("comments:new", onComment);
    };
  }, [onComment, reviewId]);
}
