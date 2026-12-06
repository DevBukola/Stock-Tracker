import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Eye, EyeOff, ShieldCheck, Check } from 'lucide-react'
import shop from '../../assets/neighborhood-shop.png'
import { useAuthStore } from './store'

const field =
  'w-full rounded-xl border border-transparent bg-[#E4E8DF] px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-500 focus:border-[#1F7A4D] focus:bg-white'

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  // later: read from a "remembered user" once the backend exists
  const userName = 'Titi'

  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phone.trim() || !password) {
      setError('Enter your phone number and password.')
      return
    }
    setError('')
    //  replace with the real API call
    login({ name: userName, phone }, 'fake-token')
    navigate('/')
  }

  return (
    <section className="flex min-h-screen">
      {/* LEFT PANEL (desktop only) */}
      <div className="hidden w-[44%] shrink-0 flex-col bg-[#1B4D36] p-10 text-white lg:flex xl:p-12">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
            <BookOpen size={20} />
          </div>
          <span className="text-lg">StockBook</span>
        </div>

        <h1 className="mt-10 text-4xl font-light leading-tight xl:text-5xl">
          Big care for your everyday business.
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-white/75">
          From the first sale to the last stock count.
          <br />
          A simpler day starts with StockBook.
        </p>

        <img
          src={shop}
          alt="A shop owner smiling behind her counter"
          className="mt-8 h-auto max-h-[420px] w-full rounded-3xl object-cover"
        />

        <div className="mt-auto flex items-center gap-2 pt-8 text-xs text-white/75">
          <ShieldCheck size={16} />
          Your records, safely in one place.
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="relative flex flex-1 flex-col items-center justify-center bg-[#F5F4EF] px-6 py-16 text-[#252D27]">
        {/* Mobile / tablet logo */}
        <div className="absolute left-6 top-6 flex items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B4D36] text-white">
            <BookOpen size={18} />
          </div>
          <span className="text-base">StockBook</span>
        </div>

        <p className="absolute right-10 top-12 hidden text-xs text-gray-500 lg:block">
          Built for neighbourhood businesses in Nigeria.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-md" noValidate>
          <h2 className="text-3xl font-light">Welcome back, {userName}</h2>
          <p className="mt-2 text-sm text-gray-500">
            Sign in and get your shop ready for the day.
          </p>

          {/* Phone */}
          <div className="mt-8">
            <label htmlFor="phone" className="mb-2 block text-xs font-medium text-gray-900">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0803 456 7890"
              className={field}
            />
            <p className="mt-2 text-xs text-gray-500">Use the number you registered with.</p>
          </div>

          {/* Password */}
          <div className="mt-5">
            <label htmlFor="password" className="mb-2 block text-xs font-medium text-gray-900">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${field} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          {error && <p className="mt-3 text-xs text-[#B3261E]">{error}</p>}

          {/* Remember + forgot */}
          <div className="mt-5 flex items-center justify-between text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="peer sr-only"
              />
              <span className="flex h-4 w-4 items-center justify-center rounded border border-[#1F7A4D] text-white peer-checked:bg-[#1F7A4D] peer-focus-visible:ring-2 peer-focus-visible:ring-[#1F7A4D]/40">
                {remember && <Check size={12} strokeWidth={3} />}
              </span>
              Keep me signed in
            </label>

            <Link to="/forgot-password" className="font-medium text-[#1F7A4D] hover:underline">
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F7A4D] py-3.5 text-sm font-medium text-white hover:bg-[#1B6B44]"
          >
            <ArrowRight size={16} /> Sign in
          </button>

          <p className="mt-5 text-center text-xs text-gray-700">
            New to StockBook?{' '}
            <Link to="/signup" className="font-medium text-[#1F7A4D] hover:underline">
              Create account
            </Link>
          </p>

          <div className="mt-5 rounded-xl bg-[#E8F2E8] px-4 py-3 text-xs text-[#1F7A4D]">
            Less paperwork. More time for your customers.
          </div>
        </form>

        <p className="mt-10 text-xs text-gray-500">
          Need a hand?{' '}
          <a href="#" className="text-[#1F7A4D] hover:underline">
            Contact StockBook support
          </a>
        </p>
      </div>
    </section>
  )
}