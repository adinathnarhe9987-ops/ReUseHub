import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Camera,
  Handshake,
  Leaf,
  Search,
  Sparkles,
} from 'lucide-react'
import CategoryCard from '../components/CategoryCard'
import ItemDetailModal from '../components/ItemDetailModal'
import ProductCard from '../components/ProductCard'
import StatCard from '../components/StatCard'
import { useApp } from '../context/useApp'
import { CATEGORIES, IMPACT_STATS } from '../data/mockData'

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Snap & List in 60 Seconds',
    description:
      'Upload a photo, add your neighborhood, and choose the item condition. Our smart categorization makes listing effortless.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Connect with Neighbors',
    description:
      'Local community members discover your item by category or distance and send a quick pickup request.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Zero-Waste Handover',
    description:
      'Coordinate a safe porch or local meetup, track your CO₂ impact on your dashboard, and keep usable goods out of landfills.',
    icon: Handshake,
  },
]

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState(null)
  const navigate = useNavigate()
  const { items, requestItem, userRequests } = useApp()

  const featuredItems = items.filter((item) => item.featured).slice(0, 4)

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchQuery.trim()
    navigate(
      trimmed
        ? `/marketplace?q=${encodeURIComponent(trimmed)}`
        : '/marketplace',
    )
  }

  const handleCategoryClick = (categoryName) => {
    navigate(`/marketplace?category=${encodeURIComponent(categoryName)}`)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-cream-200 bg-gradient-to-b from-forest-50/70 via-cream-50 to-cream-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest-600/20 bg-white px-4 py-1.5 text-xs font-semibold text-forest-800 shadow-2xs">
              <Leaf className="h-3.5 w-3.5 text-forest-600" />
              <span>AI-Powered Community Resource Sharing</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-forest-950 sm:text-5xl lg:text-6xl">
              Give What You Don’t Need.{' '}
              <span className="text-forest-700">Find What You Do.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-bark-600 sm:text-lg">
              ReUseHub connects neighbors to share furniture, electronics, books,
              and everyday essentials for free—reducing waste and strengthening
              local communities.
            </p>

            {/* Hero Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-2.5 rounded-2xl border border-cream-200 bg-white p-2 shadow-md sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chairs, bikes, monitors, books..."
                  aria-label="Search shared items"
                  className="w-full rounded-xl bg-transparent py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-800 cursor-pointer"
              >
                Search Items
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 rounded-xl border border-cream-200 bg-white px-5 py-2.5 text-sm font-semibold text-bark-900 shadow-2xs transition hover:border-forest-600/40 hover:bg-cream-100"
              >
                Browse Marketplace
              </Link>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
              >
                Donate an Item
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
              Explore by Category
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
              Browse Community Resources
            </h2>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-forest-950"
          >
            View all categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={handleCategoryClick}
            />
          ))}
        </div>
      </section>

      {/* Featured Donation Items */}
      <section className="border-y border-cream-200 bg-cream-100/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                Freshly Listed Nearby
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
                Featured Donation Items
              </h2>
            </div>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-forest-950"
            >
              Explore marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onViewDetails={setSelectedItem}
                isRequested={userRequests.some((r) => r.itemId === item.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
            Simple &amp; Circular
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            How ReUseHub Works
          </h2>
          <p className="mt-3 text-sm text-bark-600 sm:text-base">
            Sharing takes less than a minute and keeps quality items circulating
            in your neighborhood.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.step}
                className="relative rounded-2xl border border-cream-200 bg-white p-7 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-cream-200">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-bark-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bark-600">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Community Impact Statistics */}
      <section className="border-t border-cream-200 bg-forest-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest-100/80">
                Measured Sustainability
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Our Collective Community Impact
              </h2>
            </div>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-forest-100"
            >
              Start Sharing Today
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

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
