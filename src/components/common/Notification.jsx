import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export function Notification() {
  const { notification, dismissNotification } = useCart()

  if (!notification) return null

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />,
    info: <Info className="w-5 h-5 text-stone-800 shrink-0" />,
  }

  const borderStyles = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-950',
    error: 'border-red-200 bg-red-50 text-red-950',
    info: 'border-stone-200 bg-white text-stone-900',
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-slide-up shadow-xl rounded-lg">
      <div
        className={`flex items-center justify-between p-4 rounded-lg border shadow-sm ${
          borderStyles[notification.type] || borderStyles.info
        }`}
      >
        <div className="flex items-center gap-3">
          {icons[notification.type] || icons.info}
          <p className="text-sm font-medium leading-snug">{notification.message}</p>
        </div>
        <button
          type="button"
          onClick={dismissNotification}
          className="p-1 text-stone-400 hover:text-stone-700 transition-colors ml-2"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
