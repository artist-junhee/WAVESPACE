import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import type { ToastMessage } from '@/src/types';

interface Props {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<Props> = React.memo(({ toasts, onDismiss }) => {
  return (
    <div
      className="fixed top-16 left-1/2 -translate-x-1/2 md:top-auto md:left-auto md:translate-x-0 md:bottom-20 md:right-16 z-[3000] flex flex-col gap-2 w-[90vw] max-w-sm pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.level === 'success'
              ? CheckCircle2
              : toast.level === 'error'
                ? AlertCircle
                : toast.level === 'warning'
                  ? AlertTriangle
                  : Info;

          const borderTone =
            toast.level === 'success'
              ? 'border-emerald-500/40 text-emerald-300'
              : toast.level === 'error'
                ? 'border-red-500/40 text-red-300'
                : toast.level === 'warning'
                  ? 'border-amber-500/40 text-amber-300'
                  : 'border-sky-500/40 text-sky-300';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              className={`pointer-events-auto bg-[#111115]/95 backdrop-blur-xl border ${borderTone} rounded-xl px-3.5 py-2.5 shadow-2xl flex items-start gap-2.5`}
            >
              <Icon className="w-4 h-4 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white leading-snug">{toast.title}</p>
                {toast.detail && (
                  <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">{toast.detail}</p>
                )}
              </div>
              <button
                onClick={() => onDismiss(toast.id)}
                className="text-zinc-500 hover:text-zinc-200 p-0.5 cursor-pointer"
                aria-label="Close notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
});
