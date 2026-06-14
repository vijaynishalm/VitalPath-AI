'use client';

import { useEffect, useState } from 'react';

interface HealthBarProps {
  label: string;
  value: string;
  percentage: number;
  color: string;
  status: string;
  insight?: string;
}

export default function HealthBar({ label, value, percentage, color, status, insight }: HealthBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(percentage), 100);
    return () => clearTimeout(t);
  }, [percentage]);

  const statusColors: Record<string, string> = {
    normal: '#00FF88',
    good: '#00FF88',
    high: '#FF0044',
    low: '#FF6600',
    deficient: '#FF0044',
    borderline: '#FFFF00',
    critical: '#FF0044',
    excellent: '#00FFFF',
  };

  const sc =
  statusColors[
    (status || 'normal').toLowerCase()
  ] || color;

  return (
    <div className="group relative">
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono text-xs text-[#C8C8FF]">{label}</span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#6868AA]">{value}</span>
          <span
  className="font-pixel text-[7px] px-2 py-0.5"
  style={{
    color: sc,
    border: `1px solid ${sc}44`,
    backgroundColor: `${sc}11`
  }}
>
  {(status || 'normal').toUpperCase()}
</span>
        </div>
      </div>

      {/* Bar */}
      <div className="h-[10px] w-full bg-[#0A0A0F] border border-[#2A2A4A] rounded-sm overflow-hidden relative">
        <div
          className="h-full rounded-sm transition-all duration-1000 ease-out relative"
          style={{
            width: `${width}%`,
            backgroundColor: color,
            boxShadow: `0 0 6px ${color}88`,
          }}
        >
          {/* Pixel blocks effect */}
          <div className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, transparent 1px, transparent 8px, rgba(255,255,255,0.1) 8px)',
            }}
          />
        </div>
        {/* Cursor at end */}
        <div
          className="absolute top-0 h-full w-[3px] animate-pulse"
          style={{ left: `${width}%`, backgroundColor: 'white', opacity: 0.6 }}
        />
      </div>

      {/* Insight tooltip on hover */}
      {insight && (
        <div className="hidden group-hover:block absolute right-0 bottom-8 bg-[#0A0A0F] border border-[#2A2A4A] p-2 text-[#C8C8FF] font-mono text-xs w-56 z-20 shadow-xl">
          <span className="text-[#00FF88]">›</span> {insight}
        </div>
      )}
    </div>
  );
}
