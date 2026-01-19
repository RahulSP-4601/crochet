'use client';

import { Benefit } from '@/types';

interface BenefitTileProps {
  benefit: Benefit;
  index: number;
}

const icons = {
  heart: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  shield: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  sparkle: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  clock: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
};

const bgColors = [
  'bg-yarn-rose/20',
  'bg-yarn-gold/20',
  'bg-yarn-sage/20',
  'bg-yarn-lavender/20'
];

export default function BenefitTile({ benefit, index }: BenefitTileProps) {
  return (
    <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${bgColors[index % bgColors.length]} mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <span className="text-charcoal">{icons[benefit.icon]}</span>
      </div>

      <h3 className="font-serif text-xl text-charcoal mb-3">
        {benefit.title}
      </h3>

      <p className="text-muted leading-relaxed">
        {benefit.description}
      </p>
    </div>
  );
}
