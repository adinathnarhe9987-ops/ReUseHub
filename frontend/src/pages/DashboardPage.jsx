import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  Package,
  PlusCircle,
  Sparkles,
  Trash2,
} from 'lucide-react'
import StatCard from '../components/StatCard'
import { useApp } from '../context/useApp'

export default function DashboardPage() {
  const {
    user,
    userDonations,
    userRequests,
    activity,
    cancelRequest,
    toggleDonationStatus,
  } = useApp()

  const totalCo2Saved = userDonations.reduce(
    (sum, d) => sum + (d.co2SavedKg || 10),
    0,
  )
  const claimedCount = userDonations.filter(
    (d) => d.status === 'Claimed',
  ).length

  const stats = [
    {
      label: 'My Donations',
      value: String(userDonations.length),
      detail: `${claimedCount} claimed by neighbors`,
      icon: 'PackageCheck',
    },
    {
      label: 'Active Requests',
      value: String(userRequests.length),
      detail: 'Items you requested locally',
      icon: 'Users',
    },
    {
      label: 'Estimated CO₂ Saved',
      value: `${totalCo2Saved} kg`,
      detail: 'From your shared items',
      icon: 'Leaf',
    },
    {
      label: 'Community Impact Score',
      value: `${85 + userDonations.length * 5}`,
      detail: 'Top 15% in your neighborhood',
      icon: 'Recycle',
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-forest-800/15 bg-gradient-to-r from-forest-900 to-forest-800 p-7 text-white shadow-md sm:flex-row sm:items-center sm:p-9">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-forest-100">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{user.neighborhood}</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Welcome back, {user.name}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-forest-100/85">
            Track your shared items, manage pickup requests, and see the
            environmental impact you’re making in your community.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-forest-950 shadow-sm transition hover:bg-forest-100"
          >
            <PlusCircle className="h-4 w-4" />
            Donate Item
          </Link>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Browse Marketplace
          </Link>
        </div>
      </section>

      {/* Donation Statistics */}
      <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      {/* Main Content Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: My Donations & My Requests */}
        <div className="space-y-8 lg:col-span-2">
          {/* My Donations */}
          <section className="rounded-2xl border border-cream-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-bark-900">
                  My Donations
                </h2>
                <p className="text-xs text-bark-600">
                  Items you’ve shared with the community
                </p>
              </div>
              <Link
                to="/donate"
                className="text-xs font-semibold text-forest-800 hover:underline"
              >
                + Add new
              </Link>
            </div>

            {userDonations.length > 0 ? (
              <div className="mt-5 divide-y divide-cream-100">
                {userDonations.map((donation) => (
                  <div
                    key={donation.id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={donation.image}
                        alt={donation.title}
                        className="h-16 w-20 shrink-0 rounded-xl bg-cream-100 object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-bark-900">
                            {donation.title}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              donation.status === 'Claimed'
                                ? 'bg-forest-100 text-forest-900'
                                : 'bg-amber-50 text-amber-800'
                            }`}
                          >
                            {donation.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-bark-600">
                          {donation.category} &middot; {donation.condition}{' '}
                          &middot; Posted {donation.postedAt}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleDonationStatus(donation.id)}
                      className="inline-flex items-center justify-center gap-1.5 self-start rounded-xl border border-cream-200 bg-cream-50 px-3.5 py-2 text-xs font-semibold text-bark-800 transition hover:bg-cream-100 sm:self-center cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-forest-700" />
                      {donation.status === 'Available'
                        ? 'Mark Claimed'
                        : 'Re-list Available'}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-cream-50 p-6 text-center text-sm text-bark-600">
                You haven’t listed any donations yet.
              </div>
            )}
          </section>

          {/* My Requests */}
          <section className="rounded-2xl border border-cream-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-bark-900">
                  My Requests
                </h2>
                <p className="text-xs text-bark-600">
                  Items you’ve requested from neighbors
                </p>
              </div>
              <Link
                to="/marketplace"
                className="text-xs font-semibold text-forest-800 hover:underline"
              >
                Find more items
              </Link>
            </div>

            {userRequests.length > 0 ? (
              <div className="mt-5 divide-y divide-cream-100">
                {userRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={req.image}
                        alt={req.title}
                        className="h-16 w-20 shrink-0 rounded-xl bg-cream-100 object-cover"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-bark-900">
                            {req.title}
                          </h3>
                          <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                            {req.status}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1 text-xs text-bark-600">
                          <MapPin className="h-3 w-3 text-forest-700" />
                          {req.donor} &middot; {req.location} &middot;{' '}
                          {req.requestedAt}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => cancelRequest(req.id)}
                      className="inline-flex items-center gap-1.5 self-start rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 sm:self-center cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-cream-50 p-6 text-center text-sm text-bark-600">
                No active item requests.{' '}
                <Link
                  to="/marketplace"
                  className="font-semibold text-forest-800 underline"
                >
                  Browse the marketplace
                </Link>{' '}
                to request an item.
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Recent Activity */}
        <aside className="rounded-2xl border border-cream-200 bg-white p-6 shadow-2xs h-fit">
          <h2 className="font-display text-xl font-bold text-bark-900">
            Recent Activity
          </h2>
          <p className="text-xs text-bark-600">Latest updates on your account</p>

          <ol className="mt-6 space-y-5">
            {activity.map((entry) => (
              <li key={entry.id} className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                  {entry.type === 'claimed' ? (
                    <Leaf className="h-4 w-4" />
                  ) : entry.type === 'listed' ? (
                    <Package className="h-4 w-4" />
                  ) : (
                    <Clock className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-bark-900">
                    {entry.title}
                  </p>
                  <p className="mt-0.5 text-xs text-bark-600">
                    {entry.subtitle}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-bark-400">
                    {entry.time}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  )
}
