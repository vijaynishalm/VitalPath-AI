'use client';

import { useEffect, useState } from 'react';

interface VitalScoreRingProps {
  score: number;
  size?: number;
  label?: string;
}

function getScoreColor(score: number) {
  if (score >= 80) return { stroke: '#00FF88', text: '#00FF88', label: 'EXCELLENT' };
  if (score >= 60) return { stroke: '#FFFF00', text: '#FFFF00', label: 'MODERATE' };
  if (score >= 40) return { stroke: '#FF6600', text: '#FF6600', label: 'NEEDS WORK' };
  return { stroke: '#FF0044', text: '#FF0044', label: 'CRITICAL' };
}

export default function VitalScoreRing({ score, size = 140, label = 'VITAL SCORE' }: VitalScoreRingProps) {
  const [animScore, setAnimScore] = useState(0);
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const { stroke, text, label: scoreLabel } = getScoreColor(score);
  const offset = circumference - (animScore / 100) * circumference;

  useEffect(() => {
    let start = 0;
    const step = score / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= score) {
        setAnimScore(score);
        clearInterval(timer);
      } else {
        setAnimScore(Math.round(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* Background ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="8"
          />
          {/* Animated ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 8px ${stroke})`,
              transition: 'stroke-dashoffset 0.05s linear',
            }}
          />
          {/* Tick marks */}
          {Array.from({ length: 20 }).map((_, i) => {
            const angle = (i / 20) * 360;
            const rad = (angle * Math.PI) / 180;
            const x1 = size / 2 + (radius - 12) * Math.cos(rad);
            const y1 = size / 2 + (radius - 12) * Math.sin(rad);
            const x2 = size / 2 + (radius - 16) * Math.cos(rad);
            const y2 = size / 2 + (radius - 16) * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={i < (animScore / 100) * 20 ? stroke : 'rgba(255,255,255,0.1)'}
                strokeWidth="2"
              />
            );
          })}
        </svg>

        {/* Center content */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <span
            className="font-display font-black leading-none"
            style={{
              fontSize: size * 0.28,
              color: text,
              textShadow: `0 0 15px ${text}, 0 0 30px ${text}66`,
            }}
          >
            {animScore}
          </span>
          <span className="font-pixel text-[7px] text-[#6868AA] mt-1">/ 100</span>
        </div>
      </div>

      {/* Labels */}
      <div className="text-center">
        <div className="font-pixel text-[8px] tracking-widest" style={{ color: text, textShadow: `0 0 8px ${text}` }}>
          {scoreLabel}
        </div>
        <div className="font-pixel text-[7px] text-[#6868AA] mt-1">{label}</div>
      </div>
    </div>
  );
}
