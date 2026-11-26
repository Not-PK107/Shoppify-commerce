import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react'
import { useCart } from '../../hooks/useCart'

export function Header() {
  const { totalQuantity, openCart } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  // Track scroll position for subtle border elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Shop All', to: '/shop' },
  ]

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-200 ${
        isScrolled ? 'border-b border-stone-200 shadow-xs' : 'border-b border-stone-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-stone-700 hover:text-stone-950 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex flex-col items-start group">
              <span className="font-serif text-2xl tracking-[0.2em] font-semibold text-stone-900 group-hover:text-stone-700 transition-colors uppercase">
                ATELIER
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-stone-500 -mt-0.5">
                Headless E-Commerce
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.18em] font-medium transition-colors py-1 relative ${
                    isActive
                      ? 'text-stone-950 border-b-2 border-stone-950'
                      : 'text-stone-700 hover:text-stone-950'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions: Search, Customer Login/Signup, Cart */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Button */}
            <Link
              to="/shop"
              className="p-2 text-stone-700 hover:text-stone-950 transition-colors"
              aria-label="Search catalog"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/*/!* Customer Authentication Links *!/*/}
            {/*<div className="hidden sm:flex items-center space-x-2 text-xs uppercase tracking-wider font-medium text-stone-700">*/}
            {/*  <Link*/}
            {/*    to="/login"*/}
            {/*    className="flex items-center gap-1.5 p-1.5 hover:text-stone-950 transition-colors"*/}
            {/*    title="Customer Sign In"*/}
            {/*  >*/}
            {/*    <User className="w-4 h-4 text-stone-600" />*/}
            {/*    <span>Sign In</span>*/}
            {/*  </Link>*/}
            {/*  <span className="text-stone-300">/</span>*/}
            {/*  <Link*/}
            {/*    to="/signup"*/}
            {/*    className="p-1.5 hover:text-stone-950 transition-colors"*/}
            {/*  >*/}
            {/*    Register*/}
            {/*  </Link>*/}
            {/*</div>*/}

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={openCart}
              className="relative p-2 text-stone-900 hover:text-stone-700 transition-colors focus:outline-hidden"
              aria-label={`Open shopping cart with ${totalQuantity} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalQuantity > 0 && (
                <span className="absolute top-1 right-0.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-stone-900 rounded-full animate-fade-in">
                  {totalQuantity > 99 ? '99+' : totalQuantity}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-4 pb-6 space-y-4 animate-slide-down">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm uppercase tracking-wider font-medium py-2 px-3 rounded-md transition-colors ${
                    isActive
                      ? 'bg-stone-100 text-stone-950 font-semibold'
                      : 'text-stone-700 hover:bg-stone-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Customer Auth links */}
          <div className="pt-3 border-t border-stone-100 flex items-center justify-around text-xs uppercase tracking-wider font-medium text-stone-700">
            <Link
              to="/login"
              className="flex items-center gap-1.5 py-2 px-3 hover:text-stone-950"
            >
              <User className="w-4 h-4 text-stone-600" />
              <span>Sign In</span>
            </Link>
            <span className="text-stone-300">|</span>
            <Link
              to="/signup"
              className="py-2 px-3 hover:text-stone-950"
            >
              <span>Create Account</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
