import { Film, LayoutDashboard, Search, Shield, UserCircle2 } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { cn } from "../utils/cn";

const navItems = [
  { to: "/home", label: "Home", icon: LayoutDashboard },
  { to: "/library", label: "Library", icon: Film },
  { to: "/search", label: "Search", icon: Search },
  { to: "/community", label: "Community", icon: UserCircle2 },
  { to: "/admin", label: "Admin", icon: Shield }
];

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,rgba(255,0,60,0.3),rgba(157,0,255,0.35))] shadow-neon">
            <Film className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-display text-lg uppercase tracking-[0.2em] text-white">Neon Stream</p>
            <p className="text-[10px] uppercase tracking-[0.4em] text-soft">Cinematic Network</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] transition",
                    isActive
                      ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,0,60,0.18)]"
                      : "text-soft hover:bg-white/5 hover:text-white"
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/watchlist"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white"
          >
            Watchlist
          </NavLink>
          {user ? (
            <div className="flex items-center gap-3">
              <NavLink to="/profile" className="flex items-center gap-3 rounded-full bg-white/5 px-2 py-2">
                <img src={user.avatar} alt={user.username} className="h-9 w-9 rounded-full object-cover" />
                <span className="hidden text-sm font-medium text-white md:inline">{user.username}</span>
              </NavLink>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-soft"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/auth"
              className="rounded-full bg-neonRed px-4 py-2 text-xs uppercase tracking-[0.24em] text-white shadow-neon"
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
