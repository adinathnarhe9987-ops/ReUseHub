import {
  Armchair,
  Bike,
  BookOpen,
  Laptop,
  Puzzle,
  Shirt,
  Sprout,
  Utensils,
} from 'lucide-react'

const ICON_MAP = {
  Armchair,
  Laptop,
  BookOpen,
  Utensils,
  Shirt,
  Bike,
  Sprout,
  Puzzle,
}

export default function CategoryCard({ category, onClick }) {
  const IconComponent = ICON_MAP[category.icon] || Sprout

  return (
    <button
      type="button"
      onClick={() => onClick(category.name)}
      className="group flex flex-col items-start rounded-2xl border border-cream-200 bg-white p-5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-600/40 hover:shadow-md cursor-pointer"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-800 transition-colors duration-200 group-hover:bg-forest-900 group-hover:text-white">
        <IconComponent className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-base font-semibold text-bark-900">
        {category.name}
      </h3>
      <p className="mt-1 text-xs font-medium text-bark-600">
        {category.count} items available
      </p>
    </button>
  )
}
