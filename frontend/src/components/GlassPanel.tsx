import type { HTMLAttributes, PropsWithChildren } from "react";
import { cn } from "../utils/cn";

export function GlassPanel({
  children,
  className,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
