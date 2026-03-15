import { Bell, Eye, Heart, Users } from "lucide-react";
import { GlassPanel } from "../components/GlassPanel";
import { SectionHeading } from "../components/SectionHeading";
import { useAuth } from "../context/AuthContext";

export function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-10 pb-12">
      <GlassPanel className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">
        <div className="space-y-4">
          <img src={user.avatar} alt={user.username} className="h-28 w-28 rounded-full border border-neonPurple/40 object-cover" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-neonRed">Profile</p>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.08em] text-white">{user.username}</h1>
            <p className="mt-3 text-soft">{user.bio}</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: Eye, label: "Watched", value: user.stats.watched },
            { icon: Bell, label: "Reviews", value: user.stats.reviews },
            { icon: Users, label: "Following", value: user.stats.following },
            { icon: Heart, label: "Followers", value: user.stats.followers }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                <Icon className="h-5 w-5 text-neonRed" />
                <p className="mt-6 text-xs uppercase tracking-[0.3em] text-soft">{item.label}</p>
                <p className="mt-3 font-display text-3xl uppercase tracking-[0.08em] text-white">{item.value}</p>
              </div>
            );
          })}
        </div>
      </GlassPanel>
      <SectionHeading
        eyebrow="Badges"
        title="Community credibility"
        description="Profiles surface viewing milestones, review output, and social reach in a compact cinematic layout."
      />
    </div>
  );
}
