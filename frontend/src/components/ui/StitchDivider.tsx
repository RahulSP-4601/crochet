'use client';

import { useId } from 'react';

interface StitchDividerProps {
  className?: string;
}

export default function StitchDivider({ className = '' }: StitchDividerProps) {
  const gradientId = useId();

  return (
    <div className={`w-full py-8 flex items-center justify-center overflow-hidden ${className}`}>
      <svg
        className="w-full max-w-2xl h-6"
        viewBox="0 0 600 24"
        fill="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F8B4B4" />
            <stop offset="20%" stopColor="#FBBF8E" />
            <stop offset="40%" stopColor="#FDE68A" />
            <stop offset="60%" stopColor="#A7F3D0" />
            <stop offset="80%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>
        </defs>
        <path
          d="M0 12 Q30 2 60 12 T120 12 T180 12 T240 12 T300 12 T360 12 T420 12 T480 12 T540 12 T600 12"
          stroke={`url(#${gradientId})`}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Yarn knots */}
        {[60, 180, 300, 420, 540].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy="12"
            r="4"
            fill={['#F8B4B4', '#FDE68A', '#A7F3D0', '#93C5FD', '#C4B5FD'][i]}
          />
        ))}
      </svg>
    </div>
  );
}
