import React from 'react';
import { cn } from '@/lib/utils';
import { PlatformType } from '@/lib/types';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'navy' | 'royal' | 'sky' | 'success' | 'warning' | 'purple' | 'neutral';
  platform?: PlatformType;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  platform,
  size = 'md',
  children,
  ...props
}) => {
  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

  if (platform) {
    switch (platform) {
      case 'Custom':
        badgeStyle = 'bg-blue-50 text-[#0000FF] border-[#0000FF]/20 font-semibold';
        break;
      case 'Wix':
        badgeStyle = 'bg-amber-50 text-amber-800 border-amber-200 font-semibold';
        break;
      case 'Squarespace':
        badgeStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold';
        break;
    }
  } else {
    const variantStyles = {
      default: 'bg-slate-100 text-slate-700 border-slate-200',
      navy: 'bg-navy/10 text-navy border-navy/20 font-medium',
      royal: 'bg-royal/10 text-royal border-royal/20 font-medium',
      sky: 'bg-sky/20 text-blue-800 border-sky/30 font-medium',
      success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      warning: 'bg-amber-50 text-amber-800 border-amber-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
      neutral: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    badgeStyle = variantStyles[variant];
  }

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium border rounded-full transition-colors',
        sizes[size],
        badgeStyle,
        className
      )}
      {...props}
    >
      {platform && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full', {
            'bg-[#0000FF]': platform === 'Custom',
            'bg-amber-600': platform === 'Wix',
            'bg-emerald-600': platform === 'Squarespace',
          })}
        />
      )}
      {children || platform}
    </span>
  );
};
