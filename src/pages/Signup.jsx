
import { Link } from 'react-router-dom'
import { CalendarDays, ArrowLeft } from 'lucide-react'
import AuthPage from './AuthPage'

export default function Signup() {
  return <AuthPage />
}

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-5">

      <div className="w-full max-w-[420px]">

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

        <div className="bg-white border border-zinc-200 rounded-xl p-8 shadow-sm">

          <h2 className="text-lg font-semibold text-zinc-900">
            Create an account
          </h2>

          <p className="text-xs text-zinc-400 mt-2 leading-5">
            Account registration is currently unavailable.
            Please contact your administrator to get access.
          </p>

          <div className="mt-7 border border-dashed border-zinc-200 rounded-lg p-8 text-center">

            <CalendarDays
              size={25}
              className="mx-auto text-zinc-300 mb-3"
            />

            <p className="text-xs font-medium text-zinc-600">
              Registration coming soon
            </p>

            <p className="text-[10px] text-zinc-400 mt-2">
              This section will be available in a future update.
            </p>

          </div>

          <Link
            to="/login"
            className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 transition"
          >
            <ArrowLeft size={14} />
            Back to Login
          </Link>

        </div>

      </div>

    </div>
  )
}
