import { useEffect } from 'react'
import {
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'

export default function ItemDetailModal({
  item,
  onClose,
  onRequest,
  isRequested = false,
}) {
  useEffect(() => {
    if (!item) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-item-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-cream-200 bg-cream-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-bark-700 shadow-sm transition hover:bg-white hover:text-bark-900 cursor-pointer"
          aria-label="Close item details"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="bg-cream-100 flex items-center justify-center p-6">
            <img
              src={item.image}
              alt={item.title}
              className="h-64 w-full rounded-2xl object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-forest-100 px-3 py-1 text-xs font-semibold text-forest-900">
                  {item.category}
                </span>
                <span className="rounded-full border border-cream-200 bg-white px-3 py-1 text-xs font-medium text-bark-700">
                  {item.condition}
                </span>
              </div>

              <h2
                id="modal-item-title"
                className="mt-3 font-display text-2xl font-bold text-bark-900"
              >
                {item.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-bark-600">
                {item.description}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-cream-200 pt-4 text-sm text-bark-700">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-forest-700 shrink-0" />
                  <span>
                    {item.location}
                    {item.distance ? ` (${item.distance})` : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-forest-700 shrink-0" />
                  <span>Pickup: {item.pickupWindow || 'Flexible'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-forest-700 shrink-0" />
                  <span>Estimated impact: ~{item.co2SavedKg || 12} kg CO₂ saved</span>
                </div>
              </div>
            </div>

            {/* Donor & CTA */}
            <div className="mt-6 border-t border-cream-200 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-white">
                    {item.donor
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-bark-900 flex items-center gap-1">
                      {item.donor}
                      <ShieldCheck className="h-3.5 w-3.5 text-forest-700" />
                    </p>
                    <p className="text-xs text-bark-600 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {item.donorRating || '4.9'} community rating
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRequest(item)}
                disabled={isRequested}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  isRequested
                    ? 'bg-forest-100 text-forest-900 cursor-default'
                    : 'bg-forest-900 text-white shadow-sm hover:bg-forest-800 cursor-pointer'
                }`}
              >
                {isRequested ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Request Sent — Check Dashboard
                  </>
                ) : (
                  'Request This Item (Free)'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
