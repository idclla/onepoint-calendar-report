
import { useState } from 'react'
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import {
  CalendarDays,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowLeft,
} from 'lucide-react'

export default function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const isSignup = location.pathname === '/signup'

  const DEMO_EMAIL = 'admin@onepoint.com'
  const DEMO_PASSWORD = 'admin123'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const isLoggedIn =
    localStorage.getItem('calendar_auth') === 'true'

  if (isLoggedIn && !isSignup) {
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

  const transition =
    'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'

  return (
    <div className="relative w-full h-screen min-h-[600px] overflow-hidden bg-white">

      {/* LOGIN FORM PANEL */}
      <div
        className={`absolute inset-y-0 left-0 w-full md:w-1/2 h-full bg-white flex items-center justify-center px-6 sm:px-12 lg:px-20 py-10 overflow-y-auto ${transition} ${
  isSignup
    ? 'md:translate-x-full md:z-10 opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto'
    : 'translate-x-0 z-20 opacity-100'
}`}
      >
        <div className="w-full max-w-[420px]">

          {/* BRAND */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-11 h-11 bg-zinc-900 rounded-xl flex items-center justify-center">
              <CalendarDays size={22} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-semibold text-zinc-900">
                OnePoint
              </h1>
              <p className="text-xs text-zinc-400">
                Calendar Report
              </p>
            </div>
          </div>

          {/* LOGIN CONTENT */}
          <div
            className={`transition-all duration-500 ${
              isSignup
                ? 'opacity-0 translate-y-3 pointer-events-none'
                : 'opacity-100 translate-y-0'
            }`}
          >
            <h2 className="text-2xl font-semibold text-zinc-900">
              Welcome back
            </h2>

            <p className="text-sm text-zinc-400 mt-2 mb-8">
              Sign in to access your workspace.
            </p>

            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    tabIndex={isSignup ? -1 : 0}
                    className="w-full h-12 pl-11 pr-4 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-500 transition"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    tabIndex={isSignup ? -1 : 0}
                    className="w-full h-12 pl-11 pr-11 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={isSignup ? -1 : 0}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 rounded-lg px-4 py-3 text-sm">
                  {error}
                </div>
              )}

              {/* SIGN IN */}
              <button
                type="submit"
                className="w-full h-12 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm font-medium transition"
              >
                Sign In
              </button>

            </form>

            <div className="mt-8 pt-6 border-t border-zinc-100 text-center">
              <p className="text-sm text-zinc-400">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="text-zinc-900 font-semibold hover:underline"
                >
                  Sign up
                </button>
              </p>
            </div>
          </div>

          <p className="text-[11px] text-zinc-400 mt-12">
            © 2026 OnePoint. All rights reserved.
          </p>

        </div>
      </div>

      {/* SIGNUP FORM PANEL */}
      <div
       className={`absolute inset-y-0 left-0 w-full md:w-1/2 h-full bg-white flex items-center justify-center px-6 sm:px-12 lg:px-20 py-10 overflow-y-auto ${transition} ${
  isSignup
    ? 'md:translate-x-full z-20 opacity-100'
    : 'md:translate-x-full z-10 opacity-0 pointer-events-none'
}`}
      >
        <div className="w-full max-w-[420px]">

          {/* BRAND */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-11 h-11 bg-zinc-900 rounded-xl flex items-center justify-center">
              <CalendarDays size={22} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-semibold text-zinc-900">
                OnePoint
              </h1>
              <p className="text-xs text-zinc-400">
                Calendar Report
              </p>
            </div>
          </div>

          {/* SIGNUP CONTENT */}
          <div
            className={`transition-all duration-500 ${
              isSignup
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <h2 className="text-2xl font-semibold text-zinc-900">
              Create an account
            </h2>

            <p className="text-sm text-zinc-400 mt-2 mb-8">
              Get access to your OnePoint workspace.
            </p>

            <div className="border border-zinc-200 rounded-xl p-7">

              <div className="w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center mb-5">
                <CalendarDays
                  size={23}
                  className="text-zinc-500"
                />
              </div>

              <h3 className="text-sm font-semibold text-zinc-900">
                Registration coming soon
              </h3>

              <p className="text-sm text-zinc-400 mt-2 leading-6">
                Account registration is currently unavailable.
                Please contact your administrator to get access.
              </p>

            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition"
              >
                <ArrowLeft size={16} />
                Back to Login
              </button>
            </div>
          </div>

          <p className="text-[11px] text-zinc-400 mt-12">
            © 2026 OnePoint. All rights reserved.
          </p>

        </div>
      </div>

      {/* IMAGE PANEL */}
      <div
        className={`hidden md:block absolute inset-y-0 left-1/2 z-30 w-1/2 h-full overflow-hidden ${transition} ${
          isSignup
            ? '-translate-x-full'
            : 'translate-x-0'
        }`}
      >

        {/* LOGIN IMAGE */}
        <img
          src="/images/login-img.jpg"
          alt="OnePoint login background"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isSignup ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* SIGNUP IMAGE */}
        <img
          src="/images/signup-img.jpg"
          alt="OnePoint signup background"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isSignup ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/35" />

        {/* IMAGE TEXT */}
        <div className="absolute inset-0 flex flex-col justify-end p-10 lg:p-16">

          <p className="text-white/80 text-sm font-medium mb-4">
            ONEPOINT
          </p>

          <h2 className="text-3xl lg:text-4xl font-semibold text-white leading-tight max-w-lg">
            Where Potential Meets Progress.
          </h2>

          <p className="text-sm text-white/75 mt-4 max-w-md leading-6">
            Empowering ideas, inspiring possibilities, and moving forward together.
          </p>

        </div>
      </div>

    </div>
  )
}
