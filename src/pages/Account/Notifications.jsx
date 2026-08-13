import { useState } from 'react';
import { Bell, CheckCircle, Package, Tag, Award, Sparkles, Check, Trash2 } from 'lucide-react';

import { useAuthStore } from '../../store/useAuthStore';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    title: 'Order Delivered Successfully! 🚚',
    message: 'Your order #AURA-1024 containing 3 items has been delivered to your Cairo address.',
    date: 'Today, 04:30 PM',
    isRead: false,
    icon: Package,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 'NOTIF-2',
    title: 'AURA Points Earned! 👑',
    message: 'Congratulations! You earned 240 AURA Points on your latest order.',
    date: 'Yesterday, 11:15 AM',
    isRead: false,
    icon: Award,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    id: 'NOTIF-3',
    title: 'Exclusive Offer Granted! 🔥',
    message: 'You have been awarded a 20% Discount Voucher for your loyalty: AURA20',
    date: '25 May 2024, 02:00 PM',
    isRead: true,
    icon: Tag,
    color: 'bg-purple-50 text-purple-600',
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState(null);
  const markAllNotificationsRead = useAuthStore((state) => state.markAllNotificationsRead);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
    markAllNotificationsRead();
    triggerToast('All notifications marked as read! 👁️');
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all notifications?')) {
      setNotifications([]);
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
