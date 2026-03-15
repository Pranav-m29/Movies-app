import { Activity, Film, Radio, UsersRound } from "lucide-react";
import { formatNumber } from "../utils/format";
import type { DashboardStats } from "../utils/types";
import { GlassPanel } from "./GlassPanel";

const statConfig = [
  { key: "totalUsers", label: "Total Users", icon: UsersRound },
  { key: "activeUsers", label: "Active Users", icon: Activity },
  { key: "totalReviews", label: "Reviews", icon: Radio },
  { key: "totalStreams", label: "Streams", icon: Film }
] as const;

interface StatsStripProps {
  stats: DashboardStats;
}

export function StatsStrip({ stats }: StatsStripProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {statConfig.map((item) => {
        const Icon = item.icon;
        return (
          <GlassPanel key={item.key} className="border-white/8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-soft">{item.label}</p>
                <p className="mt-3 font-display text-3xl uppercase tracking-[0.08em] text-white">
                  {formatNumber(stats[item.key])}
                </p>
              </div>
              <div className="rounded-2xl border border-neonRed/20 bg-neonRed/10 p-4 text-neonRed">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </GlassPanel>
        );
      })}
    </div>
  );
}
