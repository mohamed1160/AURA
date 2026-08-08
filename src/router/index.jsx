import { Routes, Route } from 'react-router-dom'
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
import ProtectedRoute from '../components/layout/ProtectedRoute'

/* ── Auth Pages ── */
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import ForgotPassword from '../pages/Auth/ForgotPassword'
import ResetPassword from '../pages/Auth/ResetPassword'

/* ── Account Pages ── */
import AccountLayout from '../pages/Account/AccountLayout'
import Profile from '../pages/Account/Profile'
import Security from '../pages/Account/Security'
import Orders from '../pages/Account/Orders'
import Wishlist from '../pages/Account/Wishlist'
import Notifications from '../pages/Account/Notifications'
import Settings from '../pages/Account/Settings'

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

/* ── Router ──────────────────────────────────────── */
export default function AppRouter() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ── Main Pages ── */}
        <Route path="/"                   element={<Home />} />
        <Route path="/shop"               element={<Shop />} />
        <Route path="/shop/:category"     element={<Shop />} />
        <Route path="/collections"        element={<CollectionsPage />} />
        <Route path="/collections/:slug"  element={<ComingSoon name="Collection" />} />
        <Route path="/product/:id"        element={<ComingSoon name="Product" />} />
        <Route path="/new-arrivals"       element={<ComingSoon name="New Arrivals" />} />
        <Route path="/best-sellers"       element={<ComingSoon name="Best Sellers" />} />

        {/* ── Brand Pages ── */}
        <Route path="/our-story"          element={<OurStory />} />
        <Route path="/journal"            element={<Journal />} />
        <Route path="/journal/:slug"      element={<ComingSoon name="Journal Post" />} />
        <Route path="/contact"            element={<Contact />} />

        {/* ── Commerce Pages ── */}
        <Route path="/cart"               element={<Cart />} />
        <Route path="/checkout"           element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        
        {/* Wishlist can be protected or guest, based on user instructions they said /wishlist is protected */}
        <Route path="/wishlist"           element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/track-order"        element={<ComingSoon name="Track Order" />} />

        {/* ── Customer Care ── */}
        <Route path="/faqs"               element={<ComingSoon name="FAQs" />} />
        <Route path="/shipping-delivery"  element={<ComingSoon name="Shipping & Delivery" />} />
        <Route path="/returns-exchanges"  element={<ComingSoon name="Returns & Exchanges" />} />
        <Route path="/size-guide"         element={<ComingSoon name="Size Guide" />} />

        {/* ── Legal ── */}
        <Route path="/privacy-policy"     element={<ComingSoon name="Privacy Policy" />} />
        <Route path="/terms-conditions"   element={<ComingSoon name="Terms & Conditions" />} />
        <Route path="/careers"            element={<ComingSoon name="Careers" />} />

        {/* ── Auth ── */}
        <Route path="/login"              element={<Login />} />
        <Route path="/register"           element={<Register />} />
        <Route path="/forgot-password"    element={<ForgotPassword />} />
        <Route path="/reset-password"     element={<ResetPassword />} />

        {/* ── Protected Account Pages ── */}
        <Route path="/account" element={<ProtectedRoute><AccountLayout /></ProtectedRoute>}>
          <Route index element={<Profile />} />
          <Route path="security" element={<Security />} />
          <Route path="orders" element={<Orders />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ── 404 ── */}
        <Route path="*"                   element={<ComingSoon name="404 — Page Not Found" />} />
      </Routes>

      <Footer />
    </>
  )
}
