export function CinematicLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="relative flex h-36 w-36 items-center justify-center">
        <div className="absolute h-36 w-36 animate-spin rounded-full border border-neonPurple/30 border-t-neonPurple" />
        <div className="absolute h-24 w-24 animate-spin rounded-full border border-neonRed/30 border-b-neonRed [animation-direction:reverse]" />
        <div className="h-6 w-6 animate-pulseGlow rounded-full bg-[radial-gradient(circle,rgba(255,0,60,1)_0%,rgba(157,0,255,0.6)_70%,transparent_100%)]" />
      </div>
    </div>
  );
}
