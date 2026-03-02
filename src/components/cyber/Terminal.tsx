import React from 'react';
import { cn } from '@/lib/utils';

interface TerminalProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
}

export const Terminal = ({ title = "SYSTEM_CONSOLE v2.0", children, className, onClose }: TerminalProps) => {
  return (
    <div className={cn("flex flex-col rounded-lg border border-primary/30 bg-black/90 shadow-2xl overflow-hidden font-code text-sm", className)}>
      <div className="flex items-center justify-between px-4 py-2 bg-primary/20 border-b border-primary/30">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <span className="text-primary/70 font-medium ml-2 uppercase tracking-widest text-[10px]">{title}</span>
        </div>
        <div className="w-4 h-4 text-primary/50 hover:text-primary cursor-pointer transition-colors" onClick={onClose}>
          ×
        </div>
      </div>
      <div className="p-4 overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-thumb-primary/20">
        {children}
      </div>
    </div>
  );
};