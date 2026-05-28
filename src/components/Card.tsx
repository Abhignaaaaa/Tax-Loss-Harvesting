import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'gradient' | 'highlight';
  animate?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'default',
  animate = true,
  ...props
}) => {
  return (
    <div
      className={twMerge(
        clsx(
          // Base styles
          "rounded-2xl border transition-all duration-300 overflow-hidden",
          // Variant styles
          {
            "bg-dark-surface border-dark-border shadow-lg shadow-black/20 hover:border-dark-accent": variant === 'default',
            "bg-gradient-to-br from-dark-surface to-dark-card border-dark-border shadow-xl hover:shadow-2xl hover:shadow-black/30": variant === 'gradient',
            "bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-500/30 text-white shadow-lg shadow-blue-500/10": variant === 'highlight',
          },
          // Animation trigger on hover
          {
            "hover:-translate-y-1 hover:scale-[1.005]": animate && variant !== 'highlight',
          }
        ),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
