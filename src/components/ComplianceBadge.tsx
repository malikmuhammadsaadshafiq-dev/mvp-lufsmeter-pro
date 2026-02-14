"use client";

import { cn } from "@/lib/utils";

interface ComplianceBadgeProps {
  platform: "YouTube" | "Spotify" | "Apple Podcasts" | "Broadcast";
  lufs: number;
  truePeak: number;
}

const STANDARDS = {
  YouTube: { target: -14, tolerance: 1, tpMax: -1 },
  Spotify: { target: -14, tolerance: 1, tpMax: -1 },
  "Apple Podcasts": { target: -16, tolerance: 1, tpMax: -1 },
  Broadcast: { target: -23, tolerance: 0.5, tpMax: -1 },
};

export function ComplianceBadge({ platform, lufs, truePeak }: ComplianceBadgeProps) {
  const standard = STANDARDS[platform];
  const diff = Math.abs(lufs - standard.target);
  const isCompliant = diff <= standard.tolerance && truePeak <= standard.tpMax;
  const isWarning = diff <= standard.tolerance + 2 && !isCompliant;
  
  return (
    <div className="flex items-center gap-2">
      <span className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium tabular-nums",
        isCompliant && "bg-emerald-500/10 text-emerald-400",
        isWarning && "bg-amber-500/10 text-amber-400",
        !isCompliant && !isWarning && "bg-rose-500/10 text-rose-400"
      )}>
        {isCompliant ? "Compliant" : isWarning ? "Warning" : "Non-compliant"}
      </span>
      <span className="text-xs text-text-secondary tabular-nums">
        {lufs.toFixed(1)} LUFS
      </span>
    </div>
  );
}