
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { CalendarDays, Eye, EyeOff, Lock, Mail } from 'lucide-react'
import AuthPage from './AuthPage'

export default function Login() {
  return <AuthPage />
}

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  // CHANGE YOUR DEMO CREDENTIALS HERE
  const DEMO_EMAIL = 'admin@onepoint.com'
  const DEMO_PASSWORD = 'admin123'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const isLoggedIn = localStorage.getItem('calendar_auth') === 'true'

  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (
      email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() &&
      password === DEMO_PASSWORD
    ) {
      localStorage.setItem('calendar_auth', 'true')

      const destination = location.state?.from?.pathname

      navigate(
        destination && destination !== '/login'
          ? destination
          : '/dashboard',
        { replace: true }
      )
    } else {
      setError('Incorrect email or password. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-5">

      <div className="w-full max-w-[420px]">

        {/* BRAND */}
        <div className="flex flex-col items-center mb-9">

          <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center mb-4">
            <CalendarDays size={23} className="text-white" />
          </div>

          <h1 className="text-xl font-semibold text-zinc-900">
            OnePoint
          </h1>

          <p className="text-xs text-zinc-400 mt-1">
            Calendar Report
          </p>

        </div>

        {/* LOGIN CARD */}
        <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm">

          <div className="mb-7">
            <h2 className="text-lg font-semibold text-zinc-900">
              Welcome back
            </h2>

            <p className="text-xs text-zinc-400 mt-2">
              Sign in to access your workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div>

              <label className="block text-xs font-medium text-zinc-700 mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full h-11 pl-10 pr-3 border border-zinc-200 rounded-lg text-xs outline-none focus:border-zinc-500 transition"
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div>

              <label className="block text-xs font-medium text-zinc-700 mb-2">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full h-11 pl-10 pr-10 border border-zinc-200 rounded-lg text-xs outline-none focus:border-zinc-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                >
                  {showPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>

              </div>

            </div>

            {/* ERROR */}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 rounded-lg px-3 py-3 text-xs">
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full h-11 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-medium transition"
            >
              Sign In
            </button>

          </form>

          <div className="mt-6 pt-5 border-t border-zinc-100 text-center">

            <p className="text-xs text-zinc-400">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-zinc-900 font-medium hover:underline"
              >
                Sign up
              </Link>
            </p>

          </div>

        </div>

        <p className="text-center text-[10px] text-zinc-400 mt-7">
          © 2026 OnePoint. All rights reserved.
        </p>

      </div>

    </div>
  )
}
