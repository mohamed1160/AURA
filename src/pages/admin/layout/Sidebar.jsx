import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  CreditCard,
  Box,
  Tag,
  LayoutGrid,
  Archive,
  BarChart3,
  Star,
  Image as ImageIcon,
  Bell,
  MessageSquare,
  Award,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAdminStore } from '../../../store/useAdminStore';
import { useAuthStore } from '../../../store/useAuthStore';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview',       icon: LayoutDashboard, end: true },
  { to: '/admin/orders',        label: 'Orders',        icon: ShoppingBag },
  { to: '/admin/customers',     label: 'Customers',     icon: Users },
  { to: '/admin/payments',      label: 'Payments',      icon: CreditCard },
  { to: '/admin/products',      label: 'Products',      icon: Box },
  { to: '/admin/promo-codes',   label: 'Promo Codes',   icon: Tag },
  { to: '/admin/categories',    label: 'Categories',    icon: LayoutGrid },
  { to: '/admin/inventory',     label: 'Inventory',     icon: Archive },
  { to: '/admin/reports',       label: 'Reports',       icon: BarChart3 },
  { to: '/admin/reviews',       label: 'Reviews',       icon: Star },
  { to: '/admin/banners',       label: 'Banners',       icon: ImageIcon },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell, badgeKey: 'pendingNotifications' },
  { to: '/admin/messages',      label: 'Messages',      icon: MessageSquare },
  { to: '/admin/points',        label: 'Loyalty Points', icon: Award },
  { to: '/admin/settings',      label: 'Settings',      icon: Settings },
];

export default function Sidebar({ stats = {}, mobileSidebarOpen, setMobileSidebarOpen, isMobile }) {
  const { sidebarCollapsed } = useAdminStore();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const isVisible = isMobile ? mobileSidebarOpen : true;
  const width     = isMobile ? 260 : sidebarCollapsed ? 72 : 260;
  const collapsed = !isMobile && sidebarCollapsed;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside
      className="fixed left-0 flex flex-col z-40 transition-all duration-200"
      style={{
        top: 0,
        height: '100vh',
        width,
        background: 'var(--admin-sidebar-bg)',
        borderRight: '1px solid var(--admin-sidebar-border)',
        transform: isVisible ? 'translateX(0)' : 'translateX(-100%)',
      }}
    >
      {/* ── Logo / Brand ── */}
      <div
        className="flex items-center gap-3 px-5 h-[76px] shrink-0"
        style={{ borderBottom: '1px solid var(--admin-sidebar-border)' }}
      >
        <svg width="26" height="26" viewBox="0 0 28 28" fill="none" className="shrink-0">
          <path d="M14 2 L24 22 L18 22 L14 14 L10 22 L4 22 Z" fill="var(--admin-gold)" />
        </svg>
        {!collapsed && (
          <div className="leading-tight overflow-hidden flex-1">
            <p className="text-white font-semibold tracking-[0.2em] text-sm whitespace-nowrap">
              AURA
            </p>
            <p className="text-[11px] whitespace-nowrap" style={{ color: 'var(--admin-sidebar-text)' }}>
              Dashboard
            </p>
          </div>
        )}
        {/* Mobile close button */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="ml-auto p-1 rounded-lg hover:bg-white/10 transition-colors"
            style={{ color: 'var(--admin-sidebar-text)' }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end, badgeKey }) => {
          const badgeValue = badgeKey ? stats?.[badgeKey] : null;
          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => isMobile && setMobileSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm transition-colors ${
                  isActive ? 'font-medium' : 'hover:bg-white/5'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? '#ffffff' : 'transparent',
                color: isActive ? 'var(--admin-sidebar-bg)' : 'var(--admin-sidebar-text)',
              })}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} strokeWidth={1.8} className="shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1 whitespace-nowrap overflow-hidden text-ellipsis">
                    {label}
                  </span>
                  {badgeValue ? (
                    <span
                      className="text-[11px] font-semibold rounded-full px-1.5 py-0.5 min-w-[18px] text-center"
                      style={{ background: 'var(--admin-gold)', color: 'var(--admin-sidebar-bg)' }}
                    >
                      {badgeValue}
                    </span>
                  ) : null}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* ── Logout ── */}
      <div className="px-3 py-4 shrink-0" style={{ borderTop: '1px solid var(--admin-sidebar-border)' }}>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-[10px] text-sm hover:bg-white/5 transition-colors cursor-pointer"
          style={{ color: 'var(--admin-sidebar-text)' }}
        >
          <LogOut size={18} strokeWidth={1.8} className="shrink-0" />
          {!collapsed && <span>Log out</span>}
        </button>
      </div>
    </aside>
  );
}