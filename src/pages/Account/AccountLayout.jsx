import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  Crown,
} from 'lucide-react';
import profileBg from '../../assets/images/backgrounds/profile-bg.PNG';
import pharaohIcon from '../../assets/images/pharaoh_icon.png';

export default function AccountLayout() {
  const { user, logout, unreadNotificationsCount } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { name: 'My Account', path: '/account', icon: <User size={18} />, end: true },
    { name: 'My Orders', path: '/account/orders', icon: <Package size={18} /> },
    { name: 'Wishlist', path: '/account/wishlist', icon: <Heart size={18} /> },
    { name: 'Addresses', path: '/account/addresses', icon: <MapPin size={18} /> },
    { name: 'Notifications', path: '/account/notifications', icon: <Bell size={18} />, badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : null },
    { name: 'Settings', path: '/account/settings', icon: <Settings size={18} /> },
  ];

  const fullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Mohamed Ahmed' : 'Mohamed Ahmed';
  const email = user?.email || 'mohamed.dev@gmail.com';

  const memberSinceDate = user ? (() => {
    const raw = user.createdAt || user.joinedDate || user.registeredAt;
    if (raw) {
      try {
        const d = new Date(raw);
        if (!isNaN(d.getTime())) {
          return `Since ${d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
        }
      } catch (e) {
        console.error(e);
      }
    }
    const today = new Date();
    return `Since ${today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;
  })() : `Since ${new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`;

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-28 pb-16 px-4 sm:px-6 lg:px-12 relative font-sans text-gray-800"
      style={{
        backgroundImage: `url(${profileBg})`,
      }}
    >
      {/* Background Soft Warm Overlay */}
      <div className="absolute inset-0 bg-[#FAF7F2]/80 backdrop-blur-[1px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* ── Left Sidebar Panel (Matching Screenshot 1:1) ── */}
          <aside className="w-full md:w-72 shrink-0 bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-[#E3CD91]/30 flex flex-col items-center text-center">
            {/* Avatar Circle */}
            <div className="relative w-24 h-24 rounded-full bg-[#1A1A1A] p-1 shadow-md mb-4 flex items-center justify-center border-2 border-[#C89A3D]">
              <img
                src={user?.avatar || pharaohIcon}
                alt={fullName}
                className="w-full h-full object-cover rounded-full bg-[#1A1A1A]"
              />
            </div>

            {/* Name & Email */}
            <h3 className="font-bold text-gray-900 text-lg">{fullName}</h3>
            <p className="text-xs text-gray-500 font-mono mt-0.5 truncate max-w-[220px]">{email}</p>

            {/* AURA Member Badge */}
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF6EC] border border-[#C89A3D]/40 rounded-full text-[#C89A3D] text-[11px] font-bold tracking-wider uppercase shadow-2xs">
              <Crown size={13} />
              <span>AURA MEMBER</span>
            </div>

            <p className="text-[11px] text-[#C89A3D] font-bold mt-2">{memberSinceDate}</p>

            {/* Sidebar Links */}
            <nav className="w-full mt-6 flex flex-col gap-1.5 text-left border-t border-gray-100 pt-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => `
                    flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer
                    ${
                      isActive
                        ? 'bg-[#FAF6EC] text-[#C89A3D] font-bold shadow-xs border border-[#C89A3D]/20'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.name}</span>
                  </div>

                  {item.badge && (
                    <span className="w-5 h-5 rounded-full bg-[#C89A3D] text-white text-[10px] font-bold flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors mt-2 cursor-pointer"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </nav>
          </aside>

          {/* ── Main Content Area ── */}
          <main className="flex-1 w-full bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-sm border border-[#E3CD91]/30">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
