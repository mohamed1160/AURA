import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, Menu, ArrowLeft } from 'lucide-react';
import { useAdminStore } from '../../../store/useAdminStore';

export default function Topbar({ mobileSidebarOpen, setMobileSidebarOpen, isMobile }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const admin = useAdminStore((s) => s.admin) ?? { name: 'Admin', role: 'Super Admin', avatar: null };
  const notificationsCount = useAdminStore((s) => s.unreadCount) ?? 0;
  const { toggleSidebar } = useAdminStore();

  return (
    <header
      className="sticky z-30 flex items-center justify-between gap-3 h-[72px] px-6"
      style={{
        top: 0,
        background: 'var(--admin-bg-secondary)',
        borderBottom: '1px solid var(--admin-border)',
        fontFamily: 'var(--admin-font)',
      }}
    >
      {/* ── Left: hamburger (mobile), Back button & search ── */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="flex items-center justify-center w-9 h-9 rounded-[10px] shrink-0 transition-colors hover:bg-gray-100"
            style={{ color: 'var(--admin-text)' }}
          >
            <Menu size={20} />
          </button>
        ) : (
          <button
            type="button"
            onClick={toggleSidebar}
            className="flex items-center justify-center w-9 h-9 rounded-[10px] shrink-0 transition-colors hover:bg-gray-100"
            style={{ color: 'var(--admin-text-secondary)' }}
          >
            <Menu size={18} />
          </button>
        )}

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[10px] border border-gray-200 hover:bg-gray-100 transition-colors shrink-0 cursor-pointer shadow-2xs"
          style={{ color: 'var(--admin-text)' }}
          title="Go Back"
        >
          <ArrowLeft size={15} className="text-[#C89A3D]" />
          <span className="hidden sm:inline">Back</span>
        </button>

        {/* Search bar */}
        <div className="relative flex-1 max-w-[400px]">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--admin-text-secondary)' }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything..."
            className="w-full pl-10 pr-16 py-2 text-sm focus:outline-none focus:ring-2 transition-shadow"
            style={{
              borderRadius: 'var(--admin-radius-sm)',
              border: '1px solid var(--admin-border)',
              background: 'var(--admin-bg)',
              color: 'var(--admin-text)',
              fontFamily: 'var(--admin-font)',
              '--tw-ring-color': 'var(--admin-blue)',
            }}
          />
          <kbd
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded hidden sm:flex items-center gap-1"
            style={{
              color: 'var(--admin-text-secondary)',
              background: 'var(--admin-bg-secondary)',
              border: '1px solid var(--admin-border)',
              fontFamily: 'var(--admin-font)',
            }}
          >
            Ctrl + K
          </kbd>
        </div>
      </div>

      {/* ── Right: notifications + profile ── */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Bell */}
        <button
          type="button"
          className="relative w-9 h-9 flex items-center justify-center rounded-full transition-colors hover:bg-gray-100"
          style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
        >
          <Bell size={17} strokeWidth={1.8} />
          {notificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {notificationsCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <button type="button" className="flex items-center gap-2.5 group">
          {admin.avatar ? (
            <img src={admin.avatar} alt={admin.name} className="w-9 h-9 rounded-full object-cover" />
          ) : (
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
              style={{
                background: 'color-mix(in srgb, var(--admin-gold) 20%, transparent)',
                color: 'var(--admin-gold)',
              }}
            >
              {admin.name?.[0] ?? 'A'}
            </div>
          )}
          <div className="text-left leading-tight hidden md:block">
            <p className="text-sm font-medium" style={{ color: 'var(--admin-text)', fontFamily: 'var(--admin-font)' }}>
              {admin.name}
            </p>
            <p className="text-[11px]" style={{ color: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}>
              {admin.role}
            </p>
          </div>
          <ChevronDown size={15} style={{ color: 'var(--admin-text-secondary)' }} />
        </button>
      </div>
    </header>
  );
}