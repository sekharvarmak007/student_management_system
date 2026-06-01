import { useState, useCallback, useEffect } from 'react'
import { X, CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastVariant = 'default' | 'destructive' | 'success'

interface Toast {
  id: string
  title: string
  description?: string
  variant?: ToastVariant
}

let toastFn: (toast: Omit<Toast, 'id'>) => void = () => {}

export function toast(t: Omit<Toast, 'id'>) {
  toastFn(t)
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([])

  toastFn = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { ...t, id }])
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id))
    }, 4000)
  }, [])

  const dismiss = (id: string) => setToasts(prev => prev.filter(t => t.id !== id))

  const icons = {
    default: <Info className="w-4 h-4 text-primary" />,
    destructive: <XCircle className="w-4 h-4 text-destructive" />,
    success: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  }

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className={cn(
            'flex items-start gap-3 p-4 bg-card border rounded-xl shadow-lg pointer-events-auto animate-fade-in',
            t.variant === 'destructive' ? 'border-destructive/30' : 'border-border'
          )}
        >
          <div className="flex-shrink-0 mt-0.5">
            {icons[t.variant ?? 'default']}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">{t.title}</p>
            {t.description && (
              <p className="text-xs text-muted-foreground mt-0.5">{t.description}</p>
            )}
          </div>
          <button
            onClick={() => dismiss(t.id)}
            className="flex-shrink-0 p-0.5 rounded hover:bg-accent text-muted-foreground"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}
