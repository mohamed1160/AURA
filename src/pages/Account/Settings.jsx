import { useState } from 'react';
import { Settings as SettingsIcon, Lock, Bell, Globe, Check, Sparkles, Shield, Trash2 } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function Settings() {
  const { user } = useAuthStore();
  const [toastMessage, setToastMessage] = useState(null);

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [preferences, setPreferences] = useState({
    emailPromos: true,
    smsAlerts: true,
    language: 'English',
  });

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    triggerToast('Password updated successfully! 🔒');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <div className="flex flex-col gap-8 font-sans text-gray-800 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-700 animate-bounce">
          <Sparkles size={16} className="text-[#C89A3D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-serif font-bold text-gray-900">Account Settings</h2>
        <p className="text-xs text-gray-500 mt-0.5">Manage password, privacy, and communication preferences</p>
      </div>

      {/* Security & Password Form */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Lock size={18} className="text-[#C89A3D]" />
          <h3 className="font-bold text-gray-900 text-sm">Change Password</h3>
        </div>

        <form onSubmit={handlePasswordChange} className="flex flex-col gap-4 text-xs max-w-md">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Current Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C89A3D]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">New Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Confirm Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#C89A3D]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-1 py-2.5 px-5 bg-gray-900 hover:bg-black text-white font-bold rounded-xl shadow-xs cursor-pointer self-start"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* Preferences Section */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Bell size={18} className="text-[#C89A3D]" />
          <h3 className="font-bold text-gray-900 text-sm">Notifications & Subscriptions</h3>
        </div>

        <div className="flex flex-col gap-3 text-xs">
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
            <span className="font-semibold text-gray-800">Receive Promotional Emails & New Collection Drops</span>
            <input
              type="checkbox"
              checked={preferences.emailPromos}
              onChange={(e) => {
                setPreferences({ ...preferences, emailPromos: e.target.checked });
                triggerToast('Subscription updated!');
              }}
              className="w-4 h-4 accent-[#C89A3D]"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
            <span className="font-semibold text-gray-800">Receive SMS Delivery Notifications</span>
            <input
              type="checkbox"
              checked={preferences.smsAlerts}
              onChange={(e) => {
                setPreferences({ ...preferences, smsAlerts: e.target.checked });
                triggerToast('Subscription updated!');
              }}
              className="w-4 h-4 accent-[#C89A3D]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
