import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/common/PageTransition'
import Navbar from '../components/layout/Navbar'
import Home   from '../pages/Home'
import Shop   from '../pages/Shop'
import Cart     from '../pages/Cart'
import Checkout from '../pages/Checkout'
import OurStory from '../pages/OurStory'
import Contact  from '../pages/Contact'
import CollectionsPage from '../pages/Collection/CollectionsPage'
import Journal from '../pages/Journal/Journal'
import Footer from '../components/layout/Footer/Footer'
import ProtectedRoute from '../components/ProtectedRoute'
import Wishlist from '../pages/Wishlist'

/* ── Auth Pages ── */
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import ForgotPassword from '../pages/Auth/ForgotPassword'

/* ── User Account Pages ── */
import AccountLayout from '../pages/Account/AccountLayout'
import Profile from '../pages/Account/Profile'
import AccountOrders from '../pages/Account/Orders'
import AccountWishlist from '../pages/Account/Wishlist'
import AccountNotifications from '../pages/Account/Notifications'
import AccountSettings from '../pages/Account/Settings'
import Security from '../pages/Account/Security'

/* ── Admin Layout & Pages ── */
import AdminLayout   from '../pages/admin/layout/AdminLayout'
import Overview      from '../pages/admin/components/Overview'
import Orders        from '../pages/admin/components/Orders'
import Customers     from '../pages/admin/components/Customers'
import Payments      from '../pages/admin/components/Payments'
import Products      from '../pages/admin/components/Products'
import PromoCodes    from '../pages/admin/components/PromoCodes'
import Categories    from '../pages/admin/components/Categories'
import Inventory     from '../pages/admin/components/Inventory'
import Reports       from '../pages/admin/components/Reports'
import AdminReviews  from '../pages/admin/components/Reviews'
import Banners       from '../pages/admin/components/Banners'
import Notifications from '../pages/admin/components/Notifications'
import Settings      from '../pages/admin/components/Settings'
import Messages      from '../pages/admin/components/Messages'
import Points        from '../pages/admin/components/Points'

/* ── Placeholder pages ───────────────────────────── */
const ComingSoon = ({ name }) => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Cinzel, serif',
    fontSize: '1.2rem',
    letterSpacing: '0.2em',
    color: '#B8924A',
    paddingTop: '64px',
  }}>
    {name} — Coming Soon
  </div>
)

import GlobalBackButton from '../components/common/GlobalBackButton';

/* ── Router ──────────────────────────────────────── */
export default function AppRouter() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <GlobalBackButton />

      {/* Top Animated Gold Route Loading Indicator Bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bar-${location.pathname}`}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#B8924A] via-[#E3CD91] to-[#B8924A] origin-left z-[100] pointer-events-none"
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* ── Main Pages ── */}
          <Route path="/"                   element={<PageTransition><Home /></PageTransition>} />
          <Route path="/shop"               element={<PageTransition><Shop /></PageTransition>} />
          <Route path="/shop/:category"     element={<PageTransition><Shop /></PageTransition>} />
          <Route path="/collections"        element={<PageTransition><CollectionsPage /></PageTransition>} />
          <Route path="/collections/:slug"  element={<PageTransition><ComingSoon name="Collection" /></PageTransition>} />
          <Route path="/product/:id"        element={<PageTransition><ComingSoon name="Product" /></PageTransition>} />
          <Route path="/new-arrivals"       element={<PageTransition><ComingSoon name="New Arrivals" /></PageTransition>} />
          <Route path="/best-sellers"       element={<PageTransition><ComingSoon name="Best Sellers" /></PageTransition>} />

          {/* ── Brand Pages ── */}
          <Route path="/our-story"          element={<PageTransition><OurStory /></PageTransition>} />
          <Route path="/journal"            element={<PageTransition><Journal /></PageTransition>} />
          <Route path="/journal/:slug"      element={<PageTransition><ComingSoon name="Journal Post" /></PageTransition>} />
          <Route path="/contact"            element={<PageTransition><Contact /></PageTransition>} />

          {/* ── Commerce Pages ── */}
          <Route path="/cart"               element={<PageTransition><Cart /></PageTransition>} />
          <Route path="/checkout"           element={<ProtectedRoute><PageTransition><Checkout /></PageTransition></ProtectedRoute>} />
          
          {/* Wishlist route */}
          <Route path="/wishlist"           element={<ProtectedRoute><PageTransition><Wishlist /></PageTransition></ProtectedRoute>} />
          <Route path="/track-order"        element={<PageTransition><ComingSoon name="Track Order" /></PageTransition>} />

          {/* ── Customer Care ── */}
          <Route path="/faqs"               element={<PageTransition><ComingSoon name="FAQs" /></PageTransition>} />
          <Route path="/shipping-delivery"  element={<PageTransition><ComingSoon name="Shipping & Delivery" /></PageTransition>} />
          <Route path="/returns-exchanges"  element={<PageTransition><ComingSoon name="Returns & Exchanges" /></PageTransition>} />
          <Route path="/size-guide"         element={<PageTransition><ComingSoon name="Size Guide" /></PageTransition>} />

          {/* ── Legal ── */}
          <Route path="/privacy-policy"     element={<PageTransition><ComingSoon name="Privacy Policy" /></PageTransition>} />
          <Route path="/terms-conditions"   element={<PageTransition><ComingSoon name="Terms & Conditions" /></PageTransition>} />
          <Route path="/careers"            element={<PageTransition><ComingSoon name="Careers" /></PageTransition>} />

          {/* ── Auth ── */}
          <Route path="/login"              element={<PageTransition><Login /></PageTransition>} />
          <Route path="/register"           element={<PageTransition><Register /></PageTransition>} />
          <Route path="/forgot-password"    element={<PageTransition><ForgotPassword /></PageTransition>} />

          {/* ── User Account (nested layout) ── */}
          <Route path="/account" element={<ProtectedRoute><AccountLayout /></ProtectedRoute>}>
            <Route index             element={<Profile />} />
            <Route path="orders"        element={<AccountOrders />} />
            <Route path="wishlist"      element={<AccountWishlist />} />
            <Route path="addresses"     element={<Profile />} />
            <Route path="payment-methods" element={<Profile />} />
            <Route path="notifications" element={<AccountNotifications />} />
            <Route path="settings"      element={<AccountSettings />} />
            <Route path="security"      element={<Security />} />
          </Route>

          {/* ── Admin (nested layout) ── */}
          <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
            <Route index             element={<Overview />} />
            <Route path="orders"        element={<Orders />} />
            <Route path="customers"     element={<Customers />} />
            <Route path="payments"      element={<Payments />} />
            <Route path="products"      element={<Products />} />
            <Route path="promo-codes"   element={<PromoCodes />} />
            <Route path="categories"    element={<Categories />} />
            <Route path="inventory"     element={<Inventory />} />
            <Route path="reports"       element={<Reports />} />
            <Route path="reviews"       element={<AdminReviews />} />
            <Route path="banners"       element={<Banners />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="messages"      element={<Messages />} />
            <Route path="points"        element={<Points />} />
            <Route path="settings"      element={<Settings />} />
          </Route>
        </Routes>
      </AnimatePresence>

      {!isAdminRoute && <Footer />}
    </>
  )
}

