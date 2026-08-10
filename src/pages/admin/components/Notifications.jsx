import React, { useState, useEffect } from 'react';
import { getAdminData } from '../../../services/adminMockData';
import { ShoppingBag, CreditCard, Box, Star, Users, Tag, Check, CheckCheck } from 'lucide-react';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    // Try to get from data or fallback to mock
    const data = getAdminData();
    const mockNotifs = data.notifications || [
      { id: '1', type: 'order', title: 'New Order Received', message: 'Order #1024 from Ahmed Ali', time: '10 mins ago', read: false },
      { id: '2', type: 'inventory', title: 'Low Stock Alert', message: 'Classic White T-Shirt is running low (3 left)', time: '2 hours ago', read: false },
      { id: '3', type: 'payment', title: 'Payment Failed', message: 'Payment for Order #1021 declined', time: '5 hours ago', read: true },
      { id: '4', type: 'review', title: 'New Review', message: '5-star review on Black Denim Jacket', time: '1 day ago', read: true },
      { id: '5', type: 'customer', title: 'New Customer', message: 'Sarah signed up for an account', time: '2 days ago', read: true },
    ];
    setNotifications(mockNotifs);
  }, []);

  const getIcon = (type) => {
    switch(type) {
      case 'order': return <ShoppingBag className="w-5 h-5" />;
      case 'payment': return <CreditCard className="w-5 h-5" />;
      case 'inventory': return <Box className="w-5 h-5" />;
      case 'review': return <Star className="w-5 h-5" />;
      case 'customer': return <Users className="w-5 h-5" />;
      case 'promo': return <Tag className="w-5 h-5" />;
      default: return <Tag className="w-5 h-5" />;
    }
  };

  const getIconColor = (type) => {
    switch(type) {
      case 'order': return { bg: 'var(--admin-blue-bg)', color: 'var(--admin-blue)' };
      case 'payment': return { bg: 'var(--admin-red-bg)', color: 'var(--admin-red)' };
      case 'inventory': return { bg: 'var(--admin-orange-bg)', color: 'var(--admin-orange)' };
      case 'review': return { bg: 'var(--admin-yellow-bg)', color: 'var(--admin-yellow)' };
      case 'customer': return { bg: 'var(--admin-green-bg)', color: 'var(--admin-green)' };
      default: return { bg: 'var(--admin-purple-bg)', color: 'var(--admin-purple)' };
    }
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const filtered = notifications.filter(n => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Unread') return !n.read;
    if (activeTab === 'Orders') return n.type === 'order';
    if (activeTab === 'Payments') return n.type === 'payment';
    if (activeTab === 'Inventory') return n.type === 'inventory';
    return true;
  });

  const tabs = ['All', 'Unread', 'Orders', 'Payments', 'Inventory'];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in" style={{ fontFamily: 'var(--admin-font)', color: 'var(--admin-text)' }}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold mb-1">Notifications</h2>
          <p className="text-sm" style={{ color: 'var(--admin-text-secondary)' }}>
            You have {unreadCount} unread messages
          </p>
        </div>
        
        {unreadCount > 0 && (
          <button 
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ color: 'var(--admin-text)' }}
          >
            <CheckCheck className="w-4 h-4" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 hide-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors"
            style={{ 
              background: activeTab === tab ? 'var(--admin-text)' : 'transparent',
              color: activeTab === tab ? 'var(--admin-bg)' : 'var(--admin-text-secondary)',
              border: `1px solid ${activeTab === tab ? 'transparent' : 'var(--admin-border)'}`
            }}
          >
            {tab} {tab === 'Unread' && unreadCount > 0 && `(${unreadCount})`}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="rounded-[14px] overflow-hidden" style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
        {filtered.length > 0 ? (
          <div className="divide-y" style={{ borderColor: 'var(--admin-border)' }}>
            {filtered.map(notification => {
              const colors = getIconColor(notification.type);
              return (
                <div 
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className="p-4 sm:p-5 flex gap-4 transition-colors cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 relative"
                  style={{ background: notification.read ? 'transparent' : 'var(--admin-blue-bg)' }}
                >
                  {!notification.read && (
                    <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: 'var(--admin-blue)' }} />
                  )}
                  
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: colors.bg, color: colors.color }}>
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h4 className="font-semibold text-sm truncate" style={{ color: notification.read ? 'var(--admin-text)' : 'var(--admin-text)' }}>
                        {notification.title}
                      </h4>
                      <span className="text-[12px] whitespace-nowrap shrink-0" style={{ color: 'var(--admin-text-secondary)' }}>
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--admin-text-secondary)' }}>
                      {notification.message}
                    </p>
                  </div>

                  {!notification.read && (
                    <div className="shrink-0 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--admin-blue)' }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: 'var(--admin-bg)', color: 'var(--admin-text-secondary)' }}>
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium mb-1">All caught up!</h3>
            <p className="text-sm" style={{ color: 'var(--admin-text-secondary)' }}>No notifications in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
