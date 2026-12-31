import { Leaf, PackageCheck, Recycle, Users } from 'lucide-react'

const ICON_MAP = {
  PackageCheck,
  Leaf,
  Users,
  Recycle,
}

export default function StatCard({ label, value, detail, icon }) {
  const IconComponent = ICON_MAP[icon] || Leaf

  return (
    <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-2xs transition hover:border-forest-600/30 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
          <IconComponent className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 font-display text-3xl font-bold tracking-tight text-forest-950">
        {value}
      </p>
      <p className="mt-1 text-sm font-semibold text-bark-900">{label}</p>
      {detail && <p className="mt-1 text-xs text-bark-600">{detail}</p>}
    </div>
  )
}
