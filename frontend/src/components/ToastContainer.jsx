import { CheckCircle2, Info, X } from 'lucide-react'
import { useApp } from '../context/useApp'

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp()

  if (toasts.length === 0) return null

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-forest-800/20 bg-forest-950 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            {toast.type === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-forest-500" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-500" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="rounded-lg p-1 text-cream-200/70 hover:bg-forest-900 hover:text-white cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
