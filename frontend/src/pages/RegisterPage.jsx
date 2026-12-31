import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react'
import { useApp } from '../context/useApp'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { registerAccount } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedLocation = neighborhood.trim()
    const trimmedPhone = phone.trim()

    if (trimmedName.length < 2) {
      setError('Full name must be at least 2 characters.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!trimmedLocation) {
      setError('Please enter your neighborhood or city.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please accept the community sharing guidelines.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      await registerAccount({
        full_name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone || null,
        location: trimmedLocation,
        password,
      })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-lg md:grid-cols-2">
        {/* Left Eco Panel */}
        <div className="hidden flex-col justify-between bg-forest-900 p-10 text-white md:flex">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-700 text-forest-100">
              <Leaf className="h-6 w-6" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight">
              Join thousands of neighbors sharing for good.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-100/80">
              Create your free ReUseHub profile to list items in seconds,
              request local resources, and help build a zero-waste neighborhood.
            </p>
          </div>

          <ul className="space-y-3 text-sm text-forest-100/90">
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-forest-500" />
              Always free to list and claim items
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-forest-500" />
              Neighborhood-level pickup coordination
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-forest-500" />
              Track your personal CO₂ reduction
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-7 sm:p-10">
          <h1 className="font-display text-2xl font-bold text-forest-950">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-bark-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-forest-800 hover:underline"
            >
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="reg-name"
                className="block text-sm font-semibold text-bark-900"
              >
                Full Name
              </label>
              <div className="relative mt-1.5">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                <input
                  id="reg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Kulkarni"
                  autoComplete="name"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-bark-900"
              >
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-semibold text-bark-900"
                >
                  Phone Number
                </label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-neighborhood"
                  className="block text-sm font-semibold text-bark-900"
                >
                  Neighborhood / City
                </label>
                <div className="relative mt-1.5">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                  <input
                    id="reg-neighborhood"
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Baner, Pune"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-semibold text-bark-900"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-9 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-bark-400 hover:text-bark-700 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-confirm"
                  className="block text-sm font-semibold text-bark-900"
                >
                  Confirm Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    autoComplete="new-password"
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-4 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-bark-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-cream-200 accent-forest-900"
              />
              <span>
                I agree to share items in good faith and follow the ReUseHub
                community safety guidelines.
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? 'Creating account...' : 'Join ReUseHub'}
              {!isSubmitting && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
