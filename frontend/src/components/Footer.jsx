import { Link } from 'react-router-dom'
import { Heart, HeartHandshake, Leaf, Mail, MapPin } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-forest-900/10 bg-forest-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-700 text-forest-100">
                <Leaf className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                ReUseHub
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream-200/80">
              An AI-powered community resource sharing platform helping neighbors
              pass along quality goods, cut landfill waste, and build a more
              connected circular economy.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-forest-700/60 bg-forest-900/60 px-3.5 py-1.5 text-xs font-medium text-forest-100">
              <HeartHandshake className="h-3.5 w-3.5 text-forest-500" />
              <span>100% Free Community Exchange</span>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-forest-500">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/85">
              <li>
                <Link to="/marketplace" className="transition hover:text-white">
                  Browse Marketplace
                </Link>
              </li>
              <li>
                <Link to="/donate" className="transition hover:text-white">
                  Donate an Item
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition hover:text-white">
                  Member Dashboard
                </Link>
              </li>
              <li>
                <Link to="/register" className="transition hover:text-white">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Community Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-forest-500">
              Community
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream-200/85">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                <span>Serving 38 local neighborhoods</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                <span>hello@reusehub.community</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-forest-900 pt-6 text-xs text-cream-200/60 sm:flex-row">
          <p>&copy; {CURRENT_YEAR} ReUseHub. Built for sustainable communities.</p>
          <div className="flex items-center gap-6">
            <Link to="/marketplace" className="hover:text-white transition">
              Safety Guidelines
            </Link>
            <Link to="/donate" className="hover:text-white transition">
              Donation Standards
            </Link>
          </div>
        </div>
      </div>

      {/* Creator credit — very bottom of every page */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-cream-200/90">
            Made By{' '}
            <span className="font-display text-base font-bold text-white">
              Adii Narhe
            </span>
          </p>
          <Heart
            className="h-4 w-4 shrink-0 text-forest-500"
            fill="currentColor"
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  )
}
