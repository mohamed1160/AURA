import { useState } from 'react';
import { Bell, CheckCircle, Package, Tag, Award, Sparkles, Check, Trash2 } from 'lucide-react';

import { useAuthStore } from '../../store/useAuthStore';

const WELCOME_NOTIFICATIONS = [
  {
    id: 'NOTIF-WELCOME',
    title: 'Welcome to AURA! 🎉',
    message: 'Thank you for joining AURA! Explore our luxury pharaonic and streetwear collections and enjoy an extraordinary shopping experience.',
    date: 'Just now',
    isRead: false,
    icon: Sparkles,
    color: 'bg-amber-50 text-amber-600',
  },
];

export default function Notifications() {
  const { user, markAllNotificationsRead } = useAuthStore();

  const [notifications, setNotifications] = useState(() => {
    try {
      const userKey = `aura_user_notifications_${user?.email?.toLowerCase()}`;
      const stored = localStorage.getItem(userKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            icon: item.id === 'NOTIF-WELCOME' ? Sparkles : Package,
            color: item.id === 'NOTIF-WELCOME' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600',
          }));
        }
      }
    } catch {}
    return WELCOME_NOTIFICATIONS;
  });

  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updated);
    try {
      const userKey = `aura_user_notifications_${user?.email?.toLowerCase()}`;
      localStorage.setItem(userKey, JSON.stringify(updated));
    } catch {}
    markAllNotificationsRead();
    triggerToast('All notifications marked as read! 👁️');
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all notifications?')) {
      setNotifications([]);
      try {
        const userKey = `aura_user_notifications_${user?.email?.toLowerCase()}`;
        localStorage.setItem(userKey, JSON.stringify([]));
      } catch {}
      markAllNotificationsRead();
      triggerToast('Notifications cleared. 🗑️');
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans text-gray-800 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-700 animate-bounce">
          <Sparkles size={16} className="text-[#C89A3D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900">Notifications</h2>
          <p className="text-xs text-gray-500 mt-0.5">Stay updated on your orders and exclusive offers</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#C89A3D] bg-[#FAF6EC] border border-[#C89A3D]/30 rounded-xl cursor-pointer hover:bg-[#C89A3D] hover:text-white transition-all"
          >
            <Check size={14} />
            <span>Mark All Read</span>
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex flex-col gap-3">
        {notifications.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-100 text-xs text-gray-400">
            You have no active notifications.
          </div>
        ) : (
          notifications.map((n) => {
            const IconComp = n.icon;
            return (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                  !n.isRead ? 'bg-white border-[#C89A3D]/40 shadow-xs' : 'bg-gray-50/70 border-gray-100'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${n.color}`}>
                    <IconComp size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900 text-xs">{n.title}</h4>
                      {!n.isRead && (
                        <span className="w-2 h-2 rounded-full bg-[#C89A3D]"></span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{n.message}</p>
                    <span className="text-[10px] text-gray-400 font-medium block mt-1">{n.date}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
