import { Link } from "react-router-dom";
import { GlowButton } from "../components/GlowButton";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="space-y-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-neonRed">404</p>
        <h1 className="font-display text-5xl uppercase tracking-[0.08em] text-white">Signal Lost</h1>
        <p className="mx-auto max-w-md text-soft">
          The page you requested drifted beyond the broadcast range.
        </p>
        <Link to="/home">
          <GlowButton>Return Home</GlowButton>
        </Link>
      </div>
    </div>
  );
}
