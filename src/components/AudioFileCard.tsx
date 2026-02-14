"use client";

import { useState } from "react";
import { ComplianceBadge } from "./ComplianceBadge";
import { WaveformVisualizer } from "./WaveformVisualizer";
import { cn } from "@/lib/utils";

interface AudioFile {
  id: string;
  name: string;
  date: string;
  duration: string;
  integratedLufs: number;
  truePeak: number;
  loudnessRange: number;
  platform: "YouTube" | "Spotify" | "Apple Podcasts" | "Broadcast";
  status: "compliant" | "warning" | "error";
  waveformData?: number[];
}

interface AudioFileCardProps {
  file: AudioFile;
  onDelete: (id: string) => void;
}

export function AudioFileCard({ file, onDelete }: AudioFileCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  
  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(file.id);
    }, 200);
  };

  const waveformData = file.waveformData || Array.from({ length: 100 }, () => 
    Math.random() * 80 + 10
  );

  return (
    <div className={cn(
      "group relative bg-bg-raised border border-border-default rounded-lg p-4 transition-all duration-150",
      "hover:border-border-strong hover:bg-bg-hover",
      isDeleting && "opacity-0 scale-95"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium text-text-primary truncate pr-4">
            {file.name}
          </h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary tabular-nums">
            <span>{file.date}</span>
            <span>{file.duration}</span>
            <span className="text-text-tertiary">LRA: {file.loudnessRange} LU</span>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-rose-500/10 rounded text-text-tertiary hover:text-rose-400"
          aria-label="Delete file"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="mb-3">
        <WaveformVisualizer 
          data={waveformData} 
          height={48} 
          color="#7c3aed"
        />
      </div>

      <div className="flex items-center justify-between">
        <ComplianceBadge 
          platform={file.platform} 
          lufs={file.integratedLufs} 
          truePeak={file.truePeak} 
        />
        <div className="flex items-center gap-2 text-xs">
          <span className="text-text-secondary">TP:</span>
          <span className={cn(
            "tabular-nums font-medium",
            file.truePeak > -1 ? "text-rose-400" : "text-emerald-400"
          )}>
            {file.truePeak.toFixed(1)} dB
          </span>
        </div>
      </div>
    </div>
  );
}