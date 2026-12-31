import { ArrowUpRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react'

const CONDITION_STYLES = {
  'Like New': 'bg-forest-100 text-forest-900 border-forest-600/20',
  'Gently Used': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Good: 'bg-amber-50 text-amber-800 border-amber-200',
  'Needs Minor Repair': 'bg-stone-100 text-stone-700 border-stone-200',
}

export default function ProductCard({ item, onViewDetails, isRequested = false }) {
  const badgeStyle =
    CONDITION_STYLES[item.condition] ||
    'bg-cream-100 text-bark-700 border-cream-200'

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-forest-600/30 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-100">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-xs ${badgeStyle}`}
        >
          {item.condition}
        </span>
        {item.co2SavedKg && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-forest-950/80 px-2.5 py-1 text-[11px] font-medium text-forest-100 backdrop-blur-xs">
            <Sparkles className="h-3 w-3 text-forest-500" />
            ~{item.co2SavedKg} kg CO₂ saved
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-forest-700">
          <span>{item.category}</span>
          <span className="text-bark-400">{item.postedAt}</span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-bold text-bark-900 line-clamp-1">
          {item.title}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-bark-600 line-clamp-2">
          {item.description}
        </p>

        <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-bark-600">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-forest-700" />
          <span className="truncate">{item.location}</span>
          {item.distance && (
            <span className="text-bark-400">&middot; {item.distance}</span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-cream-100 pt-4">
          <div className="text-xs text-bark-600">
            By <span className="font-semibold text-bark-900">{item.donor}</span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(item)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              isRequested
                ? 'bg-forest-50 text-forest-800 border border-forest-600/30 hover:bg-forest-100'
                : 'bg-forest-900 text-white hover:bg-forest-800'
            }`}
          >
            {isRequested ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Requested
              </>
            ) : (
              <>
                View Details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
