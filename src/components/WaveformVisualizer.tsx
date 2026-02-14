"use client";

import { useEffect, useRef } from "react";

interface WaveformVisualizerProps {
  data: number[];
  height?: number;
  color?: string;
  loudnessOverlay?: number[];
}

export function WaveformVisualizer({ 
  data, 
  height = 60, 
  color = "#7c3aed",
  loudnessOverlay 
}: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const centerY = rect.height / 2;

    ctx.clearRect(0, 0, width, rect.height);

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    
    const step = width / data.length;
    
    for (let i = 0; i < data.length; i++) {
      const x = i * step;
      const amplitude = (data[i] / 100) * (rect.height / 2);
      
      if (i === 0) {
        ctx.moveTo(x, centerY - amplitude);
      } else {
        ctx.lineTo(x, centerY - amplitude);
      }
    }
    
    for (let i = data.length - 1; i >= 0; i--) {
      const x = i * step;
      const amplitude = (data[i] / 100) * (rect.height / 2);
      ctx.lineTo(x, centerY + amplitude);
    }
    
    ctx.closePath();
    ctx.stroke();

    if (loudnessOverlay && loudnessOverlay.length > 0) {
      ctx.fillStyle = "rgba(124, 58, 237, 0.2)";
      const overlayStep = width / loudnessOverlay.length;
      const barWidth = overlayStep - 1;
      
      for (let i = 0; i < loudnessOverlay.length; i++) {
        const value = loudnessOverlay[i];
        const barHeight = (value / 100) * rect.height;
        const x = i * overlayStep;
        const y = (rect.height - barHeight) / 2;
        
        ctx.fillRect(x, y, barWidth, barHeight);
      }
    }
  }, [data, color, loudnessOverlay]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ height, width: "100%" }}
      className="w-full rounded"
    />
  );
}