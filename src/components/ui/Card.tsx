import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  className,
  hoverable = false,
  padding = 'md',
  children,
  ...props
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-surfaceBorder/80 shadow-card transition-all duration-300',
        paddings[padding],
        hoverable && 'hover:shadow-premium-hover hover:-translate-y-1 hover:border-slate-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
