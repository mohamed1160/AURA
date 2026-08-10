import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, User, ShoppingBag, Menu, X, Bell, ShieldCheck } from 'lucide-react'
import { useShopStore } from '../../../store/useShopStore'
import { useAuthStore } from '../../../store/useAuthStore'
import logoImg from '../../../assets/images/aura-logo.png'
import UserMenu from './UserMenu'

const NAV_LINKS = [
  { to: '/',            label: 'Home' },
  { to: '/shop',        label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/our-story',   label: 'Our Story' },
  { to: '/journal',     label: 'Journal' },
  { to: '/contact',     label: 'Contact' },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    setIsSearchOpen(false)
    window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`
  }

  const cart = useShopStore((state) => state.cart);
  const validCart = cart ? cart.filter(item => item && typeof item.price === 'number') : [];
  const cartCount = validCart.reduce((total, item) => total + (item.quantity || 1), 0);

  const { isAuthenticated, user, isLoading } = useAuthStore();

  const isAdmin = isAuthenticated && user && (user.role === 'admin' || user.email?.toLowerCase() === 'admin@gmail.com');
  
  // Dummy notification count for authenticated users
  const unreadNotifications = 3; 

  const renderUserIcon = () => {
    if (isAuthenticated && user) {
      if (user.avatar) {
        return <img src={user.avatar} alt={user.firstName} className="w-6 h-6 rounded-full object-cover" />;
      }
      const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
      if (initials) {
        return (
          <div className="w-6 h-6 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-[9px] font-bold">
            {initials}
          </div>
        );
      }
    }
    return <User size={18} strokeWidth={1.5} />;
  };

  return (
    <header id="site-navbar" className="
      fixed top-0 left-0 right-0 z-50
      flex items-center justify-between
      px-4 md:px-11 h-16
      backdrop-blur-sm
      border-b border-[#D4C4A0]/40
    ">
      {/* Logo */}
      <NavLink
        to="/"
        className="hover:opacity-75 transition-opacity flex items-center justify-center"
      >
        <img src={logoImg} alt="AURA" className="h-16 md:h-20 w-auto object-contain mix-blend-multiply scale-110 origin-center" />
      </NavLink>

      {/* Nav Links — desktop only */}
      <nav className="hidden md:block">
        <ul className="flex items-center gap-10">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) => `
                  relative font-[family-name:var(--font-ui)] text-[0.7rem] font-medium
                  tracking-[0.18em] uppercase pb-1 transition-colors duration-200
                  after:absolute after:bottom-0 after:left-0 after:h-[1.5px]
                  after:bg-[#B8924A] after:transition-all after:duration-300
                  ${isActive
                    ? 'text-[#B8924A] after:w-full'
                    : 'text-[#3D2B0E] after:w-0 hover:text-[#B8924A] hover:after:w-full'
                  }
                `}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Action Icons */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Admin Dashboard Button (Only visible to Admin) */}
        {isAdmin && (
          <NavLink
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C89A3D]/15 hover:bg-[#C89A3D] text-[#C89A3D] hover:text-white border border-[#C89A3D]/50 rounded-full text-[0.65rem] font-bold tracking-wider uppercase transition-all duration-300 shadow-sm"
          >
            <ShieldCheck size={14} />
            <span>Dashboard</span>
          </NavLink>
        )}

        {/* Search */}
        <div className="relative">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="relative w-9 h-9 flex items-center justify-center text-[#3D2B0E] hover:text-[#B8924A] transition-colors duration-200 cursor-pointer"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>

          {isSearchOpen && (
            <form
              onSubmit={handleSearchSubmit}
              className="absolute right-0 top-12 w-72 bg-white p-3 rounded-2xl shadow-xl border border-[#D4C4A0]/60 flex items-center gap-2 z-50"
            >
              <input
                type="text"
                autoFocus
                placeholder="Search products, hoodies, tees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:border-[#B8924A]"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-[#B8924A] text-white text-xs font-bold rounded-xl hover:bg-[#a37d38] cursor-pointer shrink-0"
              >
                Go
              </button>
            </form>
          )}
        </div>

        {/* Notifications (Auth Only) */}
        {isAuthenticated && (
          <NavLink to="/account/notifications" aria-label="Notifications" className="relative w-9 h-9 flex items-center justify-center text-[#3D2B0E] hover:text-[#B8924A] transition-colors duration-200">
            <Bell size={18} strokeWidth={1.5} />
            {unreadNotifications > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
            )}
          </NavLink>
        )}

        {/* User Account */}
        <div className="relative">
          <button 
            aria-label="Account" 
            disabled={isLoading}
            onClick={() => !isLoading && setIsUserMenuOpen(!isUserMenuOpen)}
            className={`relative w-9 h-9 flex items-center justify-center text-[#3D2B0E] transition-colors duration-200 ${isLoading ? 'opacity-50 cursor-default' : 'hover:text-[#B8924A] cursor-pointer'}`}
          >
            {renderUserIcon()}
          </button>
          
          <UserMenu isOpen={isUserMenuOpen} onClose={() => setIsUserMenuOpen(false)} />
        </div>

        {/* Cart */}
        <NavLink to="/cart" aria-label="Cart" className="relative w-9 h-9 flex items-center justify-center text-[#3D2B0E] hover:text-[#B8924A] transition-colors duration-200">
          <ShoppingBag size={18} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="
              absolute -top-1 -right-1
              w-4 h-4 rounded-full
              bg-[#B8924A] text-white
              flex items-center justify-center
              text-[0.55rem] font-semibold font-[family-name:var(--font-ui)]
            ">
              {cartCount}
            </span>
          )}
        </NavLink>

        {/* Hamburger — mobile only */}
        <button
          type="button"
          aria-label="Menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden relative w-9 h-9 flex items-center justify-center text-[#3D2B0E] hover:text-[#B8924A] transition-colors duration-200"
        >
          {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu Drawer — mobile only */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#D4C4A0]/40 overflow-hidden"
          >
            <ul className="flex flex-col px-4 py-4 gap-1">
              {isAdmin && (
                <li className="mb-2">
                  <NavLink
                    to="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2.5 px-3 rounded-xl bg-[#C89A3D] text-white font-bold text-[0.8rem] tracking-[0.14em] uppercase shadow-sm"
                  >
                    <ShieldCheck size={16} />
                    Admin Dashboard
                  </NavLink>
                </li>
              )}
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) => `
                      block py-3 font-[family-name:var(--font-ui)] text-[0.8rem] font-medium
                      tracking-[0.14em] uppercase transition-colors duration-200
                      ${isActive ? 'text-[#B8924A]' : 'text-[#3D2B0E]'}
                    `}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}