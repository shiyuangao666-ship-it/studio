"use client";

import { Gauge, Target, Trophy, TrendingUp } from "lucide-react";

interface StatsDisplayProps {
  wpm: number;
  accuracy: number;
  score: number;
  level: number;
}

const StatCard = ({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) => (
    <div className="flex flex-col items-center justify-center p-4 bg-background/30 rounded-lg backdrop-blur-sm border border-primary/20">
        <div className="text-primary mb-2">{icon}</div>
        <div className="text-2xl md:text-3xl font-bold text-accent">{value}</div>
        <div className="text-xs text-muted-foreground uppercase tracking-widest">{label}</div>
    </div>
);

export default function StatsDisplay({ wpm, accuracy, score, level }: StatsDisplayProps) {
  const iconStyle = "size-8 md:size-10 drop-shadow-[0_0_8px_hsl(var(--primary))]";

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      <StatCard icon={<Gauge className={iconStyle} />} value={wpm} label="WPM" />
      <StatCard icon={<Target className={iconStyle} />} value={`${accuracy}%`} label="Accuracy" />
      <StatCard icon={<Trophy className={iconStyle} />} value={score} label="Score" />
      <StatCard icon={<TrendingUp className={iconStyle} />} value={level} label="Level" />
    </div>
  );
}
