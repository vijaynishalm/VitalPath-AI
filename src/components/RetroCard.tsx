'use client';

import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface RetroCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'green' | 'cyan' | 'pink' | 'orange' | 'yellow';
  title?: string;
  titleIcon?: string;
  badge?: string;
  badgeColor?: string;
  corners?: boolean;
}

const glowMap = {
  green: 'border-[#00FF88]/40 shadow-[0_0_20px_rgba(0,255,136,0.1)]',
  cyan: 'border-[#00FFFF]/40 shadow-[0_0_20px_rgba(0,255,255,0.1)]',
  pink: 'border-[#FF00FF]/40 shadow-[0_0_20px_rgba(255,0,255,0.1)]',
  orange: 'border-[#FF6600]/40 shadow-[0_0_20px_rgba(255,102,0,0.1)]',
  yellow: 'border-[#FFFF00]/40 shadow-[0_0_20px_rgba(255,255,0,0.1)]',
};

const titleColorMap = {
  green: 'text-[#00FF88]',
  cyan: 'text-[#00FFFF]',
  pink: 'text-[#FF00FF]',
  orange: 'text-[#FF6600]',
  yellow: 'text-[#FFFF00]',
};

export default function RetroCard({
  children,
  className,
  glowColor = 'green',
  title,
  titleIcon,
  badge,
  badgeColor = '#00FF88',
  corners = true,
}: RetroCardProps) {
  return (
    <div
      className={clsx(
        'relative bg-[#1A1A2E] border rounded-sm overflow-hidden',
        glowMap[glowColor],
        className
      )}
    >
      {/* Corner decorations */}
      {corners && (
        <>
          <div className={clsx('absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 z-10', `border-[${glowColor === 'green' ? '#00FF88' : glowColor === 'cyan' ? '#00FFFF' : glowColor === 'pink' ? '#FF00FF' : glowColor === 'orange' ? '#FF6600' : '#FFFF00'}]`)} />
          <div className={clsx('absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 z-10', `border-[${glowColor === 'green' ? '#00FF88' : glowColor === 'cyan' ? '#00FFFF' : glowColor === 'pink' ? '#FF00FF' : glowColor === 'orange' ? '#FF6600' : '#FFFF00'}]`)} />
        </>
      )}

      {/* Inner gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

      {/* Header */}
      {(title || badge) && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2A4A]">
          {title && (
            <div className="flex items-center gap-2">
              {titleIcon && <span>{titleIcon}</span>}
              <span className={clsx('font-pixel text-[9px] tracking-widest', titleColorMap[glowColor])}>
                {title}
              </span>
            </div>
          )}
          {badge && (
            <span
              className="font-pixel text-[7px] px-2 py-1 border"
              style={{ color: badgeColor, borderColor: `${badgeColor}44`, backgroundColor: `${badgeColor}11` }}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
