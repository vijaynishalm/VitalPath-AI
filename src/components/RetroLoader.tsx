'use client';

import { useEffect, useState } from 'react';

interface RetroLoaderProps {
  message?: string;
  subMessage?: string;
}

const LOADING_TEXTS = [
  'INITIALIZING AI CORE...',
  'LOADING HEALTH MATRIX...',
  'CONNECTING TO GEMINI...',
  'PARSING MEDICAL DATA...',
  'RUNNING DIAGNOSTICS...',
  'CALIBRATING SENSORS...',
  'PROCESSING...',
];

export default function RetroLoader({ message = 'ANALYZING...', subMessage }: RetroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [textIdx, setTextIdx] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const pTimer = setInterval(() => {
      setProgress(p => Math.min(p + Math.random() * 3, 95));
    }, 100);

    const tTimer = setInterval(() => {
      setTextIdx(i => (i + 1) % LOADING_TEXTS.length);
    }, 700);

    const dTimer = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);

    return () => {
      clearInterval(pTimer);
      clearInterval(tTimer);
      clearInterval(dTimer);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0A0A0F]/95 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="w-96 border border-[#00FF88]/40 bg-[#1A1A2E] p-8 text-center">
        {/* ASCII Art spinner */}
        <div className="font-pixel text-[#00FF88] text-2xl mb-6 animate-spin-slow">◈</div>

        {/* Main message */}
        <div className="font-pixel text-[#00FF88] text-xs mb-4 neon-text-green">
          {message}
        </div>

        {/* Sub text */}
        <div className="font-mono text-[#6868AA] text-xs mb-6">
          {LOADING_TEXTS[textIdx]}{dots}
        </div>

        {/* Progress bar */}
        <div className="w-full h-3 bg-[#0A0A0F] border border-[#2A2A4A] mb-2 overflow-hidden">
          <div
            className="h-full bg-[#00FF88] transition-all duration-100"
            style={{
              width: `${progress}%`,
              boxShadow: '0 0 8px #00FF88',
              backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0px, transparent 1px, transparent 6px, rgba(255,255,255,0.15) 6px)',
            }}
          />
        </div>

        <div className="font-pixel text-[8px] text-[#00FF88]">{Math.round(progress)}%</div>

        {subMessage && (
          <div className="mt-4 font-mono text-xs text-[#6868AA] border border-[#2A2A4A] p-2">
            {subMessage}
          </div>
        )}
      </div>
    </div>
  );
}
