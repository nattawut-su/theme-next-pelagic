'use client';

import React, { useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, LayoutContext } from '@nack/theme-next-pelagic';
import type { ChartData, ChartOptions } from 'chart.js';
import { ChartCanvas } from '@/components/ChartCanvas';

const ChartDemo = () => {
  const { layoutConfig } = useContext(LayoutContext);
  const isDark = layoutConfig.colorScheme === 'dark';
  const textColor = isDark ? '#e2e8f0' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(148, 163, 184, 0.25)';

  const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

  const lineData: ChartData = {
    labels,
    datasets: [
      { label: 'First Dataset', data: [65, 59, 80, 81, 56, 55, 40], borderColor: '#0284c7', backgroundColor: '#0284c7', tension: 0.4 },
      { label: 'Second Dataset', data: [28, 48, 40, 19, 86, 27, 90], borderColor: '#14b8a6', backgroundColor: '#14b8a6', tension: 0.4 },
    ],
  };

  const barData: ChartData = {
    labels,
    datasets: [
      { label: 'My First dataset', backgroundColor: '#0284c7', data: [65, 59, 80, 81, 56, 55, 40] },
      { label: 'My Second dataset', backgroundColor: '#6366f1', data: [28, 48, 40, 19, 86, 27, 90] },
    ],
  };

  const pieData: ChartData = {
    labels: ['A', 'B', 'C'],
    datasets: [{ data: [540, 325, 702], backgroundColor: ['#0284c7', '#6366f1', '#14b8a6'] }],
  };

  const radarData: ChartData = {
    labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
    datasets: [
      { label: '2025', borderColor: '#0284c7', backgroundColor: 'rgba(2,132,199,0.2)', data: [65, 59, 90, 81, 56, 55, 40] },
      { label: '2026', borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.2)', data: [28, 48, 40, 19, 96, 27, 100] },
    ],
  };

  const axisOptions: ChartOptions = {
    plugins: { legend: { labels: { color: textColor } } },
    scales: {
      x: { ticks: { color: textColor }, grid: { color: gridColor } },
      y: { ticks: { color: textColor }, grid: { color: gridColor } },
    },
  };

  const legendOnly: ChartOptions = {
    plugins: { legend: { labels: { color: textColor } } },
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Linear Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="line" data={lineData} options={axisOptions} /></CardContent>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Bar Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="bar" data={barData} options={axisOptions} /></CardContent>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Pie Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="pie" data={pieData} options={legendOnly} /></CardContent>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Doughnut Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="doughnut" data={pieData} options={legendOnly} /></CardContent>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Polar Area Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="polarArea" data={pieData} options={legendOnly} /></CardContent>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-6">
        <Card>
          <CardHeader><CardTitle>Radar Chart</CardTitle></CardHeader>
          <CardContent><ChartCanvas type="radar" data={radarData} options={legendOnly} /></CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChartDemo;
