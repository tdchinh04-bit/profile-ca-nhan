import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up pointer-events-none">
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#111524]/95 backdrop-blur-xl border border-emerald-400/30 text-sm font-medium text-slate-100 shadow-[0_12px_36px_-8px_rgba(0,0,0,0.8)]">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
};
