'use client';

import React, { useId } from 'react';

export interface LogoProps {
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  iconOnly?: boolean;
}

const SIZE_MAP = {
  sm: { icon: 32, text: 'text-base', badge: 'text-[9.5px] px-1.5 py-0.5', sub: 'text-[8.5px]' },
  md: { icon: 38, text: 'text-lg', badge: 'text-[10px] px-2 py-0.5', sub: 'text-[9.5px]' },
  lg: { icon: 44, text: 'text-xl', badge: 'text-[11px] px-2.5 py-0.5', sub: 'text-[10px]' },
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'auto',
  size = 'md',
  showText = true,
  className = '',
  iconOnly = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const cfg = SIZE_MAP[size];
  const isDark = variant === 'dark';
  const prismGradId = `thuypd-prism-${uid}`;

  const iconElement = (
    <svg
      viewBox="0 0 40 40"
      width={cfg.icon}
      height={cfg.icon}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    >
      <defs>
        <linearGradient id={prismGradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDark ? '#6366f1' : '#533afd'} />
          <stop offset="60%" stopColor="#4434d4" />
          <stop offset="100%" stopColor={isDark ? '#4434d4' : '#2e2b8c'} />
        </linearGradient>
      </defs>

      <rect width="40" height="40" rx="11" fill={`url(#${prismGradId})`} />
      <rect
        x="0.6"
        y="0.6"
        width="38.8"
        height="38.8"
        rx="10.4"
        stroke="#ffffff"
        strokeOpacity={isDark ? 0.22 : 0.18}
        strokeWidth="1.2"
      />

      {/* Spark T-Prism Mark */}
      <path d="M10 13.5L20 9.5L30 13.5L27 17H13L10 13.5Z" fill="#ffffff" />
      <path d="M17.5 17H22.5V29L20 31L17.5 29V17Z" fill="#ffffff" />
    </svg>
  );

  if (iconOnly || !showText) {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {iconElement}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {iconElement}

      <div className="flex flex-col justify-center text-left leading-tight">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-extrabold tracking-tight font-sans ${cfg.text} ${
              isDark ? 'text-white' : 'text-[#0d253d]'
            }`}
          >
            THUYPD
          </span>
          <span
            className={`font-mono font-bold tracking-wide rounded-md border leading-none ${cfg.badge} ${
              isDark
                ? 'bg-[#533afd]/20 text-indigo-300 border-[#533afd]/40'
                : 'bg-[#eef2ff] text-[#4434d4] border-[#c7d2fe]'
            }`}
          >
            .SITE
          </span>
        </div>
        <span
          className={`font-semibold tracking-wider uppercase mt-0.5 ${cfg.sub} ${
            isDark ? 'text-slate-400' : 'text-[#64748d]'
          }`}
        >
          Thiết Kế Website Chuyên Nghiệp
        </span>
      </div>
    </div>
  );
};
