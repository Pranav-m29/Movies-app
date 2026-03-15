import { useState } from "react";
import { SendHorizonal } from "lucide-react";
import { useRealtimeComments } from "../hooks/useRealtimeComments";
import { formatDate } from "../utils/format";
import type { Comment } from "../utils/types";
import { GlowButton } from "./GlowButton";

interface CommentSectionProps {
  reviewId: string;
  initialComments: Comment[];
}

export function CommentSection({ reviewId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [message, setMessage] = useState("");

  useRealtimeComments(reviewId, (comment) => {
    if (comment.reviewId === reviewId) {
      setComments((current) => [comment, ...current]);
    }
  });

  return (
    <div className="space-y-5">
      <div className="rounded-[24px] border border-white/10 bg-black/30 p-4">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Drop a reaction, theory, or spoiler-tagged reply..."
          className="h-24 w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-soft/60"
        />
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.28em] text-soft">Live thread enabled</span>
          <GlowButton
            type="button"
            onClick={() => {
              if (!message.trim()) {
                return;
              }
              setComments((current) => [
                {
                  id: crypto.randomUUID(),
                  reviewId,
                  userId: "local-user",
                  userName: "You",
                  userAvatar: "https://i.pravatar.cc/100?img=12",
                  comment: message,
                  createdAt: new Date().toISOString(),
                  upvotes: 0,
                  downvotes: 0
                },
                ...current
              ]);
              setMessage("");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs"
          >
            <SendHorizonal className="h-4 w-4" />
            Send
          </GlowButton>
        </div>
      </div>
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-[20px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <img
                src={comment.userAvatar}
                alt={comment.userName}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-white">{comment.userName}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-soft">
                  {formatDate(comment.createdAt)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-soft">{comment.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
