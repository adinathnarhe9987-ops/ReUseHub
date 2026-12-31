import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PlusCircle, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import ItemDetailModal from '../components/ItemDetailModal'
import ProductCard from '../components/ProductCard'
import { useApp } from '../context/useApp'
import { CATEGORIES, CONDITIONS } from '../data/mockData'

export default function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const initialCategory = searchParams.get('category') || 'All'

  const [query, setQuery] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedCondition, setSelectedCondition] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const { items, requestItem, userRequests } = useApp()

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesCondition =
        selectedCondition === 'All' || item.condition === selectedCondition
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)

      return matchesCategory && matchesCondition && matchesQuery
    })
  }, [items, query, selectedCategory, selectedCondition])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    const next = new URLSearchParams(searchParams)
    if (category === 'All') {
      next.delete('category')
    } else {
      next.set('category', category)
    }
    setSearchParams(next)
  }

  const handleQueryChange = (value) => {
    setQuery(value)
    const next = new URLSearchParams(searchParams)
    if (!value.trim()) {
      next.delete('q')
    } else {
      next.set('q', value)
    }
    setSearchParams(next)
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory('All')
    setSelectedCondition('All')
    setSearchParams({})
  }

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedCondition !== 'All'

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-cream-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
            Community Exchange
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-forest-950">
            Marketplace
          </h1>
          <p className="mt-1.5 text-sm text-bark-600">
            Browse {items.length} free, community-shared items available for
            local pickup.
          </p>
        </div>
        <Link
          to="/donate"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-forest-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
        >
          <PlusCircle className="h-4 w-4" />
          Donate an Item
        </Link>
      </div>

      {/* Search & Filter Controls */}
      <div className="mt-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by item name, neighborhood, or keyword..."
              aria-label="Search marketplace items"
              className="w-full rounded-xl border border-cream-200 bg-white py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 shadow-2xs focus:border-forest-700 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-bark-400" />
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                aria-label="Filter by condition"
                className="rounded-xl border border-cream-200 bg-white py-2.5 pr-8 pl-9 text-sm font-medium text-bark-800 shadow-2xs focus:border-forest-700 focus:outline-none cursor-pointer"
              >
                <option value="All">All Conditions</option>
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cream-200 bg-white px-3.5 py-2.5 text-sm font-medium text-bark-700 transition hover:bg-cream-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-forest-900 text-white shadow-2xs'
                : 'border border-cream-200 bg-white text-bark-700 hover:bg-cream-100'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.name)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat.name
                  ? 'bg-forest-900 text-white shadow-2xs'
                  : 'border border-cream-200 bg-white text-bark-700 hover:bg-cream-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-medium text-bark-600">
        <span>
          Showing {filteredItems.length}{' '}
          {filteredItems.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Product Grid */}
      {filteredItems.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onViewDetails={setSelectedItem}
              isRequested={userRequests.some((r) => r.itemId === item.id)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-cream-200 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-bark-900">
            No matching items found
          </p>
          <p className="mt-1 text-sm text-bark-600">
            Try adjusting your search keywords or clearing your category filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Clear All Filters
          </button>
        </div>
      )}

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onRequest={(item) => requestItem(item)}
        isRequested={
          selectedItem
            ? userRequests.some((r) => r.itemId === selectedItem.id)
            : false
        }
      />
    </div>
  )
}
