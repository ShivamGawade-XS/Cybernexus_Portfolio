import React from 'react';
import { cn } from '@/lib/utils';

interface CyberCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'accent';
  glitch?: boolean;
}

export const CyberCard = React.forwardRef<HTMLDivElement, CyberCardProps>(
  ({ className, children, variant = 'primary', glitch = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative p-6 bg-card/50 border border-white/10 backdrop-blur-sm group overflow-hidden transition-all duration-300",
          glitch && "glitch-hover",
          variant === 'primary' && "hover:border-primary/50",
          variant === 'secondary' && "hover:border-secondary/50",
          className
        )}
        {...props}
      >
        <div className={cn(
          "absolute top-0 left-0 w-2 h-2 border-t border-l",
          variant === 'primary' ? "border-primary" : "border-secondary"
        )} />
        <div className={cn(
          "absolute bottom-0 right-0 w-2 h-2 border-b border-r",
          variant === 'primary' ? "border-primary" : "border-secondary"
        )} />
        
        {/* Glow effect on hover */}
        <div className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500",
          variant === 'primary' ? "bg-primary" : "bg-secondary"
        )} />

        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

CyberCard.displayName = "CyberCard";