import type { ButtonHTMLAttributes, PropsWithChildren } from "react";
import { cn } from "../utils/cn";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export function GlowButton({
  children,
  className,
  variant = "primary",
  ...props
}: PropsWithChildren<GlowButtonProps>) {
  return (
    <button
      className={cn(
        "relative overflow-hidden rounded-full px-5 py-3 text-sm font-semibold uppercase tracking-[0.24em] transition duration-300",
        variant === "primary" &&
          "bg-[linear-gradient(120deg,rgba(255,0,60,0.95),rgba(157,0,255,0.85),rgba(255,0,60,0.95))] bg-[length:200%_100%] text-white shadow-neon hover:scale-[1.02] hover:animate-shimmer",
        variant === "secondary" &&
          "border border-white/10 bg-white/5 text-white shadow-purple hover:border-neonPurple/60 hover:bg-white/10",
        variant === "ghost" && "border border-white/10 bg-black/20 text-soft hover:border-neonRed/40 hover:text-white",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
