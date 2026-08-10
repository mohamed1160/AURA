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
import LoginPage from '../pages/Login/LoginPage'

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
        <Route path="/login"              element={<LoginPage />} />
        <Route path="/register"           element={<ComingSoon name="Register" />} />
        <Route path="/forgot-password"    element={<ComingSoon name="Forgot Password" />} />

        {/* ── Admin (nested layout) ── */}
        <Route path="/admin" element={<AdminLayout />}>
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
          <Route path="settings"      element={<Settings />} />
        </Route>
      </Routes>

      <Footer />
    </>
  )
}
