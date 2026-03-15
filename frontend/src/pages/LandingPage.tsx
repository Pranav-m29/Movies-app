import { Sparkles, TimerReset, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { HeroBanner } from "../components/HeroBanner";
import { MovieRow } from "../components/MovieRow";
import { SectionHeading } from "../components/SectionHeading";
import { movies } from "../services/mockData";
import { GlowButton } from "../components/GlowButton";
import { GlassPanel } from "../components/GlassPanel";

const valueProps = [
  {
    title: "Live Review Energy",
    description: "Jump into spoiler-aware discussions and react to reviews in real time.",
    icon: Users
  },
  {
    title: "Custom Playback",
    description: "Stream with subtitle toggles, cinematic controls, and quality switching.",
    icon: TimerReset
  },
  {
    title: "Neon Discovery",
    description: "Browse recommendation rails driven by ratings, trends, and watch history.",
    icon: Sparkles
  }
];

export function LandingPage() {
  return (
    <div className="space-y-16 pb-12">
      <HeroBanner movie={movies[0]} />

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <GlassPanel className="bg-white/[0.04]">
          <SectionHeading
            eyebrow="Platform Vision"
            title="A Futuristic Movie Universe"
            description="Neon Stream merges premium streaming, social reviews, community debate, and admin-grade insights into one polished experience."
          />
        </GlassPanel>
        <div className="grid gap-4">
          {valueProps.map((item) => {
            const Icon = item.icon;
            return (
              <GlassPanel key={item.title} className="flex items-start gap-4">
                <div className="rounded-2xl border border-neonRed/20 bg-neonRed/10 p-3 text-neonRed">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase tracking-[0.08em] text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-soft">{item.description}</p>
                </div>
              </GlassPanel>
            );
          })}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Featured Library"
            title="High-Voltage Premieres"
            description="A first look at the featured titles, built with hover glows, cinematic gradients, and rich detail states."
          />
          <Link to="/library">
            <GlowButton variant="secondary">Browse Library</GlowButton>
          </Link>
        </div>
        <MovieRow movies={movies.slice(0, 4)} />
      </section>
    </div>
  );
}
