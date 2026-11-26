import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail, User, ArrowRight, ShieldCheck, Info } from 'lucide-react'

export function SignupPage() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [infoMessage, setInfoMessage] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setInfoMessage(
      'Account registration is prepared for customer API integration. You can shop and checkout seamlessly as a guest.'
    )
    setTimeout(() => {
      navigate('/shop')
    }, 2500)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white border border-stone-200 p-8 sm:p-10 rounded-sm shadow-xs">
        {/* Header */}
        <div className="text-center">
          <span className="text-[10px] uppercase tracking-[0.25em] text-stone-500 font-semibold">
            Registration
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900 mt-1 uppercase">
            Create Account
          </h1>
          <p className="text-xs text-stone-500 mt-2">
            Join ATELIER for priority access to releases and faster checkout.
          </p>
        </div>

        {/*/!* Architecture note *!/*/}
        {/*<div className="p-3.5 bg-stone-50 border border-stone-200 rounded-sm flex items-start gap-3">*/}
        {/*  <Info className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />*/}
        {/*  <div className="text-[11px] text-stone-600 leading-relaxed">*/}
        {/*    <strong>Architecture Note:</strong> Guest shopping is fully active. Carts persist in local storage, and checkout is handled natively by Shopify.*/}
        {/*  </div>*/}
        {/*</div>*/}

        {infoMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs rounded-sm animate-fade-in flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-stone-900 mb-1.5">
                First Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First"
                  className="w-full bg-stone-50/50 border border-stone-300 rounded-sm pl-8 pr-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:border-stone-950 focus:bg-white"
                />
                <User className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-semibold text-stone-900 mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last"
                className="w-full bg-stone-50/50 border border-stone-300 rounded-sm px-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:border-stone-950 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-stone-900 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-stone-50/50 border border-stone-300 rounded-sm pl-8 pr-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:border-stone-950 focus:bg-white"
              />
              <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest font-semibold text-stone-900 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-stone-50/50 border border-stone-300 rounded-sm pl-8 pr-3 py-2 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:border-stone-950 focus:bg-white"
              />
              <Lock className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-stone-950 hover:bg-stone-800 text-white font-semibold py-3.5 px-4 text-xs uppercase tracking-[0.2em] rounded-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Create Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center pt-4 border-t border-stone-100 text-xs text-stone-500">
          <span>Already have an account? </span>
          <Link
            to="/login"
            className="font-semibold text-stone-900 hover:text-stone-700 underline underline-offset-4"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}
