import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GlowButton } from "../components/GlowButton";
import { GlassPanel } from "../components/GlassPanel";
import { useAuth } from "../context/AuthContext";

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({
    username: "",
    email: "nova@example.com",
    password: "password123"
  });
  const { login, register } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="grid min-h-[calc(100vh-6rem)] items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.5em] text-neonRed">Access Gateway</p>
        <h1 className="font-display text-5xl uppercase tracking-[0.08em] text-white md:text-6xl">
          Enter the streaming network.
        </h1>
        <p className="max-w-xl text-base leading-8 text-soft">
          Secure JWT sessions, Google sign-in support, email verification hooks, and a cinematic identity layer built into the auth flow.
        </p>
      </div>
      <GlassPanel className="border-white/10 bg-white/[0.04] p-8">
        <div className="mb-8 flex rounded-full border border-white/10 bg-black/30 p-1">
          {(["login", "signup"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              className={`flex-1 rounded-full px-4 py-3 text-xs uppercase tracking-[0.25em] transition ${
                mode === item ? "bg-neonRed text-white shadow-neon" : "text-soft"
              }`}
            >
              {item === "login" ? "Sign In" : "Create Account"}
            </button>
          ))}
        </div>

        <form
          className="space-y-5"
          onSubmit={async (event) => {
            event.preventDefault();
            if (mode === "login") {
              await login(form.email, form.password);
            } else {
              await register(form.username, form.email, form.password);
            }
            navigate("/home");
          }}
        >
          {mode === "signup" && (
            <label className="block space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-soft">Username</span>
              <input
                value={form.username}
                onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-white outline-none transition focus:border-neonPurple"
                placeholder="NovaWatcher"
              />
            </label>
          )}
          <label className="block space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-soft">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-white outline-none transition focus:border-neonRed"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-soft">Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-4 text-white outline-none transition focus:border-neonPurple"
            />
          </label>

          <GlowButton type="submit" className="w-full">
            {mode === "login" ? "Launch Dashboard" : "Create Neon ID"}
          </GlowButton>

          <button
            type="button"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white transition hover:border-neonPurple/50"
          >
            Continue with Google
          </button>
        </form>
      </GlassPanel>
    </div>
  );
}
