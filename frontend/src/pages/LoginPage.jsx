import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Leaf, Lock, Mail } from 'lucide-react'
import { useApp } from '../context/useApp'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { loginAccount } = useApp()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmedEmail = email.trim()
    if (!trimmedEmail || !password) {
      setError('Please enter both your email and password.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      await loginAccount({ email: trimmedEmail, password })
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.')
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
              Welcome back to your neighborhood exchange.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-100/80">
              Sign in to manage your donated items, respond to pickup requests,
              and track your environmental impact.
            </p>
          </div>

          <div className="rounded-2xl border border-forest-700/60 bg-forest-950/40 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-500">
              Community Note
            </p>
            <p className="mt-1.5 text-sm text-cream-100/90">
              Every item shared keeps valuable materials in circulation and
              builds stronger local connections.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-7 sm:p-10">
          <h1 className="font-display text-2xl font-bold text-forest-950">
            Sign in to ReUseHub
          </h1>
          <p className="mt-1.5 text-sm text-bark-600">
            New to the community?{' '}
            <Link
              to="/register"
              className="font-semibold text-forest-800 hover:underline"
            >
              Create an account
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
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
                htmlFor="login-email"
                className="block text-sm font-semibold text-bark-900"
              >
                Email Address
              </label>
              <div className="relative mt-2">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                <input
                  id="login-email"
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

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-bark-900"
              >
                Password
              </label>
              <div className="relative mt-2">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-bark-400" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-cream-200 bg-cream-50/50 py-2.5 pr-10 pl-10 text-sm text-bark-900 placeholder:text-bark-400 focus:border-forest-700 focus:bg-white focus:outline-none disabled:opacity-60"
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

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-bark-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-cream-200 accent-forest-900"
                />
                Remember me
              </label>
              <Link
                to="/register"
                className="font-medium text-forest-800 hover:underline"
              >
                Need an account?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
              {!isSubmitting && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
