import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  PlusCircle,
  Store,
  User,
  X,
} from 'lucide-react'
import { useApp } from '../context/useApp'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/marketplace', label: 'Marketplace', icon: Store },
  { to: '/donate', label: 'Donate Item', icon: PlusCircle },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logoutUser } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    setMobileOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/80 bg-cream-50/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-900 text-forest-100 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Leaf className="h-5 w-5" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-forest-950 leading-none">
              ReUseHub
            </span>
            <span className="text-[10px] font-medium tracking-wider text-forest-700 uppercase mt-0.5">
              Community Share
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-forest-900 text-white shadow-xs'
                    : 'text-bark-700 hover:bg-cream-100 hover:text-forest-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {user.isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 rounded-full border border-cream-200 bg-white px-3 py-1.5 text-sm font-medium text-bark-900 shadow-2xs transition hover:border-forest-600/40"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-100 text-forest-900">
                  <User className="h-3.5 w-3.5" />
                </span>
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-bark-600 transition hover:bg-cream-100 hover:text-bark-900 cursor-pointer"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-bark-700 transition hover:bg-cream-100 hover:text-forest-900"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-forest-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800"
              >
                Join Community
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-bark-700 hover:bg-cream-100 md:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-forest-900 text-white'
                      : 'text-bark-700 hover:bg-cream-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-cream-200 pt-4 flex flex-col gap-2">
            {user.isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 rounded-xl border border-cream-200 bg-white px-4 py-2.5 text-sm font-medium text-bark-900 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Sign Out ({user.name})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-cream-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-bark-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-forest-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Join Community
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
