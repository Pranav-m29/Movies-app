import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "../components/Navbar";
import { pageVariants } from "../animations/pageVariants";

export function AppShell() {
  const location = useLocation();
  const isAuthScreen = location.pathname === "/auth";

  return (
    <div className="relative min-h-screen overflow-hidden bg-base text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(157,0,255,0.18),transparent_25%),radial-gradient(circle_at_top_right,rgba(255,0,60,0.18),transparent_30%),linear-gradient(180deg,#0A0A0A,#0D0D11)]" />
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-[-8rem] top-20 h-72 w-72 animate-float rounded-full bg-neonPurple/10 blur-3xl" />
        <div className="absolute right-[-5rem] top-1/3 h-80 w-80 animate-pulseGlow rounded-full bg-neonRed/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-white/[0.03] blur-3xl" />
      </div>
      {!isAuthScreen && <Navbar />}
      <main className="relative z-10 mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
