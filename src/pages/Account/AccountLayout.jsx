import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { User, Package, Heart, Bell, Settings, LogOut, Shield } from 'lucide-react';

export default function AccountLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Profile', path: '/account', icon: <User size={18} />, end: true },
    { name: 'Security', path: '/account/security', icon: <Shield size={18} /> },
    { name: 'Orders', path: '/account/orders', icon: <Package size={18} /> },
    { name: 'Wishlist', path: '/account/wishlist', icon: <Heart size={18} /> },
    { name: 'Notifications', path: '/account/notifications', icon: <Bell size={18} /> },
    { name: 'Settings', path: '/account/settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-24 pb-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-serif font-bold text-[#2C2C2C] mb-8">My Account</h1>
        
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="w-full md:w-64 shrink-0 bg-white rounded-2xl shadow-sm border border-[#ECE6DD] overflow-hidden">
            <div className="p-6 border-b border-[#ECE6DD] flex items-center gap-4">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.firstName} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#2C2C2C] text-white flex items-center justify-center text-lg font-bold">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </div>
              )}
              <div>
                <p className="font-bold text-[#2C2C2C]">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-[#777777] truncate w-32">{user?.email}</p>
              </div>
            </div>
            
            <nav className="p-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                    ${isActive ? 'bg-[#FAF7F2] text-[#C89A3D]' : 'text-[#777777] hover:bg-[#FAF7F2] hover:text-[#2C2C2C]'}
                  `}
                >
                  {item.icon}
                  {item.name}
                </NavLink>
              ))}
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 mt-2 transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 w-full bg-white rounded-2xl shadow-sm border border-[#ECE6DD] p-6 sm:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
