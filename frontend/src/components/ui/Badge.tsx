'use client';

import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'gradient';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-yarn-lavender/20 text-charcoal border border-yarn-lavender/30',
    gradient: 'bg-gradient-to-r from-yarn-rose/20 via-yarn-gold/20 to-yarn-lavender/20 text-charcoal border border-yarn-lavender/20'
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
