import React from 'react';

export const Logo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="flex items-center gap-2 select-none">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 2C9.925 2 5 6.925 5 13c0 8.25 11 17 11 17s11-8.75 11-17c0-6.075-4.925-11-11-11z"
        fill="#1e3a8a"
      />
      <circle cx="16" cy="13" r="6.5" fill="#ffffff" />
      <text
        x="16"
        y="16.5"
        textAnchor="middle"
        fill="#1e3a8a"
        fontSize="10"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        P
      </text>
    </svg>
    {!compact && (
      <div className="leading-tight">
        <div className="font-semibold text-slate-900 tracking-tight text-base">ParkWise</div>
        <div className="text-[11px] text-slate-500 font-medium -mt-0.5">Nagpur Urban Mobility</div>
      </div>
    )}
  </div>
);
