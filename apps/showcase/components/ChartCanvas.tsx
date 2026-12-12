'use client';

import React, { useEffect, useRef } from 'react';
import Chart, { type ChartConfiguration, type ChartData, type ChartOptions, type ChartType } from 'chart.js/auto';

export interface ChartCanvasProps {
  type: ChartType;
  data: ChartData;
  options?: ChartOptions;
  className?: string;
  height?: number;
}

export function ChartCanvas({ type, data, options, className, height = 300 }: ChartCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const config: ChartConfiguration = {
      type,
      data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        ...options,
      },
    };

    const instance = new Chart(canvas, config);
    return () => instance.destroy();
  }, [type, data, options]);

  return (
    <div className={className} style={{ height }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
