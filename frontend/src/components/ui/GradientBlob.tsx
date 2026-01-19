'use client';

interface GradientBlobProps {
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function GradientBlob({
  color,
  size = 'md',
  className = ''
}: GradientBlobProps) {
  const sizes = {
    sm: 'w-32 h-32 md:w-48 md:h-48',
    md: 'w-48 h-48 md:w-72 md:h-72',
    lg: 'w-64 h-64 md:w-96 md:h-96',
    xl: 'w-80 h-80 md:w-[28rem] md:h-[28rem]'
  };

  // Static blobs - no animation for better performance
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none will-change-auto ${sizes[size]} ${className}`}
      style={{ backgroundColor: color }}
    />
  );
}
