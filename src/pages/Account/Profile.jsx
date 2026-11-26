import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import {
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Settings as SettingsIcon,
  Camera,
  Edit3,
  Check,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  Gift,
  Award,
  Tag,
  Upload,
  X,
} from 'lucide-react';
import pharaohIcon from '../../assets/images/pharaoh_icon.png';
import ankhIcon from '../../assets/images/ankh_icon.png';
import pyramidIcon from '../../assets/images/pyramid_icon.png';
import scarabIcon from '../../assets/images/scarab_icon.png';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [toastMessage, setToastMessage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);

  // Form State initialized from User state (or clean fallbacks)
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
  });

  // Sync if user state changes
  useEffect(() => {
    if (user) {
      setProfileForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
      });
    }
  }, [user]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveProfile = (e) => {
    e?.preventDefault();
    updateUser({
      firstName: profileForm.firstName,
      lastName: profileForm.lastName,
      email: profileForm.email,
      phone: profileForm.phone,
      address: profileForm.address,
      city: profileForm.city,
    });
    setIsEditing(false);
    triggerToast('Profile information updated successfully! ✨');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        triggerToast('File size must be smaller than 5MB ⚠️');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result;
        updateUser({ avatar: base64Url });
        setIsAvatarModalOpen(false);
        triggerToast('Profile picture updated successfully! ✨');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectPreset = (presetImg) => {
    updateUser({ avatar: presetImg });
    setIsAvatarModalOpen(false);
    triggerToast('Profile picture updated! 👑');
  };

  const fullName = `${profileForm.firstName} ${profileForm.lastName}`.trim() || 'Valued Customer';

  // Real User Orders & Metrics
  const allOrders = JSON.parse(localStorage.getItem('aura_customer_orders') || '[]');
  const userOrders = allOrders.filter(
    (o) => o.customer?.email?.toLowerCase() === user?.email?.toLowerCase()
  );
  const totalOrdersCount = userOrders.length;
  const totalSpentAmount = userOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const availablePoints = user?.availablePoints || 0;

  return (
    <div className="flex flex-col gap-8 font-sans text-gray-800 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-700 animate-bounce">
          <Sparkles size={16} className="text-[#C89A3D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Header ── */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-gray-900 tracking-tight">My Account</h1>
        <p className="text-xs text-gray-500 mt-1">Manage your information, orders and preferences</p>
      </div>

      {/* ── 3 Top Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
        {/* Card 1: Total Orders */}
        <div className="bg-[#FAF6EC]/80 p-5 rounded-2xl border border-[#C89A3D]/20 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-10 h-10 rounded-full bg-white text-[#C89A3D] flex items-center justify-center mb-2 shadow-2xs">
            <ShoppingBag size={20} />
          </div>
          <p className="text-2xl font-extrabold text-gray-900">{totalOrdersCount}</p>
          <span className="text-xs font-bold text-gray-700 mt-0.5">Total Orders</span>
          <Link to="/account/orders" className="text-[11px] font-semibold text-[#C89A3D] hover:underline mt-2">
            View all orders
          </Link>
        </div>

        {/* Card 2: Total Spent */}
        <div className="bg-[#FAF6EC]/80 p-5 rounded-2xl border border-[#C89A3D]/20 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-10 h-10 rounded-full bg-white text-[#C89A3D] flex items-center justify-center mb-2 shadow-2xs font-bold text-base">
            £
          </div>
          <p className="text-xl font-extrabold text-gray-900">EGP {totalSpentAmount.toLocaleString()}</p>
          <span className="text-xs font-bold text-gray-700 mt-0.5">Total Spent</span>
          <span className="text-[11px] font-medium text-gray-400 mt-2">From all time</span>
        </div>

        {/* Card 3: AURA Points */}
        <div className="bg-[#FAF6EC]/80 p-5 rounded-2xl border border-[#C89A3D]/20 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all">
          <div className="w-10 h-10 rounded-full bg-white text-[#C89A3D] flex items-center justify-center mb-2 shadow-2xs">
            <Award size={20} />
          </div>
          <p className="text-2xl font-extrabold text-gray-900">{availablePoints}</p>
          <span className="text-xs font-bold text-gray-700 mt-0.5">AURA Points</span>
          <Link to="/shop" className="text-[11px] font-semibold text-[#C89A3D] cursor-pointer hover:underline mt-2">
            Earn more points
          </Link>
        </div>
      </div>

      {/* ── Middle Grid (Account Information & Quick Shortcuts) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Account Information Card */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-700">Account Information</h3>
            <button
              type="button"
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-[#C89A3D]/30 text-[#C89A3D] bg-[#FAF6EC] hover:bg-[#C89A3D] hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <Edit3 size={14} />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-xs pt-1">
            {/* Avatar with Camera Icon */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-full bg-[#1A1A1A] p-1 border-2 border-[#C89A3D] shadow-md flex items-center justify-center">
                <img src={user?.avatar || pharaohIcon} alt={fullName} className="w-full h-full object-cover rounded-full bg-[#1A1A1A]" />
              </div>
              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(true)}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#C89A3D] text-white flex items-center justify-center shadow-md hover:bg-[#b58832] transition-colors cursor-pointer border-2 border-white"
                title="Change Profile Picture"
              >
                <Camera size={13} />
              </button>
            </div>

            {/* Editable Information Fields */}
            <div className="flex-1 w-full flex flex-col gap-3">
              {isEditing ? (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">First Name</label>
                      <input
                        type="text"
                        value={profileForm.firstName}
                        onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl font-bold focus:outline-none focus:border-[#C89A3D]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-500 mb-1">Last Name</label>
                      <input
                        type="text"
                        value={profileForm.lastName}
                        onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl font-bold focus:outline-none focus:border-[#C89A3D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl font-mono font-semibold focus:outline-none focus:border-[#C89A3D]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-gray-500 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-xl font-mono font-semibold focus:outline-none focus:border-[#C89A3D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 py-2 px-4 bg-[#C89A3D] text-white text-xs font-bold rounded-xl shadow-xs hover:bg-[#b58832] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Check size={14} />
                    <span>Save Changes</span>
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <span className="text-[11px] font-semibold text-gray-400 block">Full Name</span>
                    <span className="text-sm font-bold text-gray-900">{fullName}</span>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-gray-400 block">Email Address</span>
                    <span className="text-xs font-semibold text-gray-900 font-mono">{profileForm.email}</span>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-gray-400 block">Phone Number</span>
                    <span className="text-xs font-semibold text-gray-900 font-mono">{profileForm.phone}</span>
                  </div>
                </>
              )}
            </div>
          </form>
        </div>

        {/* Right: Quick Shortcuts Card */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between gap-4">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-700">Quick Shortcuts</h3>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <Link
              to="/account/orders"
              className="p-3 bg-gray-50/80 hover:bg-[#FAF6EC] hover:text-[#C89A3D] rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <Package size={22} className="text-gray-500 group-hover:text-[#C89A3D]" />
              <span className="font-bold text-[11px]">My Orders</span>
            </Link>

            <Link
              to="/account/wishlist"
              className="p-3 bg-gray-50/80 hover:bg-[#FAF6EC] hover:text-[#C89A3D] rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <Heart size={22} className="text-gray-500 group-hover:text-[#C89A3D]" />
              <span className="font-bold text-[11px]">Wishlist</span>
            </Link>

            <Link
              to="/account/addresses"
              className="p-3 bg-gray-50/80 hover:bg-[#FAF6EC] hover:text-[#C89A3D] rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <MapPin size={22} className="text-gray-500 group-hover:text-[#C89A3D]" />
              <span className="font-bold text-[11px]">Addresses</span>
            </Link>

            <Link
              to="/account/notifications"
              className="p-3 bg-gray-50/80 hover:bg-[#FAF6EC] hover:text-[#C89A3D] rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group relative"
            >
              {useAuthStore.getState().unreadNotificationsCount > 0 && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#C89A3D] text-white text-[9px] font-bold flex items-center justify-center">
                  {useAuthStore.getState().unreadNotificationsCount}
                </span>
              )}
              <Bell size={22} className="text-gray-500 group-hover:text-[#C89A3D]" />
              <span className="font-bold text-[11px]">Notifications</span>
            </Link>

            <Link
              to="/account/settings"
              className="p-3 bg-gray-50/80 hover:bg-[#FAF6EC] hover:text-[#C89A3D] rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
            >
              <SettingsIcon size={22} className="text-gray-500 group-hover:text-[#C89A3D]" />
              <span className="font-bold text-[11px]">Settings</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Section: Recent Orders (Matching Screenshot 1:1) ── */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h3 className="text-xs font-bold tracking-widest uppercase text-gray-700">Recent Orders</h3>
          <Link to="/account/orders" className="text-xs font-bold text-[#C89A3D] hover:underline flex items-center gap-1">
            <span>View All Orders</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-semibold uppercase text-[10px]">
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {userOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400 text-xs font-medium">
                    No orders placed yet. Start shopping to view your order history here!
                  </td>
                </tr>
              ) : (
                userOrders.slice(0, 3).map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-gray-900">
                      <div>
                        <span>Order #{ord.id}</span>
                        <span className="text-[10px] text-gray-400 font-normal block">{(ord.items || []).length} items</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-gray-500">{ord.createdAt ? new Date(ord.createdAt).toLocaleDateString() : 'Recent'}</td>
                    <td className="py-3.5 px-4 font-extrabold text-gray-900">EGP {(ord.total || 0).toLocaleString()}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold border bg-amber-50 text-amber-700 border-amber-200">
                        {ord.orderStatus || ord.paymentStatus || 'Processing'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to="/account/orders"
                        className="text-xs font-bold text-gray-800 hover:text-[#C89A3D] inline-flex items-center gap-1"
                      >
                        <span>View Details</span>
                        <ChevronRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Avatar Selection / Upload Modal ── */}
      {isAvatarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-[#ECE6DD] flex flex-col gap-5 relative animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">Change Profile Picture</h3>
                <p className="text-xs text-gray-500 mt-0.5">Upload your image or pick an AURA preset avatar</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAvatarModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Upload From Device Button */}
            <label className="w-full py-4 px-4 bg-[#FAF6EC] hover:bg-[#F5EEDC] border-2 border-dashed border-[#C89A3D]/40 rounded-2xl flex items-center justify-center gap-3 cursor-pointer transition-all text-[#C89A3D] font-bold text-xs shadow-2xs">
              <Upload size={18} />
              <span>Upload Photo from Device</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {/* Or Select Preset Avatars */}
            <div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-3">
                Or Choose an AURA Preset Avatar
              </span>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { name: 'Pharaoh', img: pharaohIcon },
                  { name: 'Ankh', img: ankhIcon },
                  { name: 'Pyramid', img: pyramidIcon },
                  { name: 'Scarab', img: scarabIcon },
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPreset(preset.img)}
                    className="flex flex-col items-center gap-1.5 p-2 bg-gray-50 hover:bg-[#FAF6EC] rounded-2xl border border-gray-100 hover:border-[#C89A3D] transition-all cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#1A1A1A] p-1 border-2 border-[#C89A3D] overflow-hidden flex items-center justify-center shadow-xs">
                      <img src={preset.img} alt={preset.name} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <span className="text-[10px] font-semibold text-gray-600 group-hover:text-[#C89A3D]">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
