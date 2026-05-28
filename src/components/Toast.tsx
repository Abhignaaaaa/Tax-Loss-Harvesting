import React from 'react';
import { X, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useHarvestStore } from '../store/useHarvestStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useHarvestStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-start gap-3 p-4 rounded-xl bg-dark-card border border-dark-border shadow-2xl shadow-black pointer-events-auto animate-slide-up"
          role="alert"
        >
          {toast.type === 'success' && (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          )}
          {toast.type === 'info' && (
            <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          )}
          {toast.type === 'error' && (
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}

          <div className="flex-1 text-sm text-slate-200 font-medium">
            {toast.message}
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-slate-400 hover:text-slate-200 transition-colors shrink-0"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
