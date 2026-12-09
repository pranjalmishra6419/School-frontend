import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (type, message, title) => {
      if (!message) return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, message: String(message), title }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  const api = {
    success: (msg, title = 'Success') => push('success', msg, title),
    error: (msg, title = 'Error') => push('error', msg, title),
    warning: (msg, title = 'Notice') => push('warning', msg, title),
    info: (msg, title = 'Info') => push('info', msg, title),
  };

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />,
    error: <XCircle className="h-5 w-5 shrink-0 text-rose-600" />,
    warning: <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />,
    info: <Info className="h-5 w-5 shrink-0 text-sky-600" />,
  };

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-2.5 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto relative rounded-2xl border border-slate-200 bg-white p-3.5 pr-9 shadow-xl"
          >
            <div className="flex items-start gap-2.5">
              {icons[t.type] || icons.info}
              <div className="min-w-0 flex-1">
                {t.title && (
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    {t.title}
                  </div>
                )}
                <div className="text-sm font-bold text-slate-900">{t.message}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="absolute right-2.5 top-2.5 rounded-lg p-1 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
