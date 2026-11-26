import { AlertTriangle, RefreshCw } from 'lucide-react'

export function ErrorState({
  title = 'Something went wrong',
  message = 'An error occurred while loading content from Shopify.',
  onRetry = null,
}) {
  return (
    <div className="max-w-lg mx-auto my-12 p-8 border border-red-100 rounded-xl bg-red-50/50 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
        <AlertTriangle className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-serif font-semibold text-stone-900 mb-2">{title}</h3>
      <p className="text-sm text-stone-600 mb-6 leading-relaxed font-mono text-xs bg-white/70 p-3 rounded border border-red-100 overflow-x-auto text-left">
        {message}
      </p>

      {onRetry && (
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs uppercase tracking-wider font-medium rounded-sm transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        </div>
      )}
    </div>
  )
}
