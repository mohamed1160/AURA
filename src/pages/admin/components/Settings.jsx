import { useState } from 'react';
import {
  CreditCard,
  Truck,
  Share2,
  Lock,
  PhoneCall,
  Megaphone,
  FileText,
  BookOpen,
  Save,
  RotateCcw,
  Check,
  Sparkles,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Globe,
  MapPin,
  Clock,
  Mail,
  Smartphone,
  ShieldCheck,
  Key,
  CheckCircle2,
  DollarSign,
  Info,
  Edit3,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { GOVERNORATE_RATES } from '../../../utils/shippingRates';

// Tabs configuration
const SETTINGS_TABS = [
  { id: 'payment', label: 'Payment Methods & Footer', icon: CreditCard },
  { id: 'shipping', label: 'Shipping & Governorates Rates', icon: Truck },
  { id: 'social', label: 'Social Media Links & Icons', icon: Share2 },
  { id: 'security', label: 'Admin Security & Password', icon: Lock },
  { id: 'contact', label: 'Store Contact & Operating Hours', icon: PhoneCall },
  { id: 'announcement', label: 'Top Announcement Banner', icon: Megaphone },
  { id: 'policies', label: 'Store Policies & Terms', icon: FileText },
  { id: 'journal', label: 'Journal Posts & Articles', icon: BookOpen },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('payment');
  const [toastMessage, setToastMessage] = useState(null);

  // 1. Payment Methods & Footer State
  const [paymentSettings, setPaymentSettings] = useState({
    vodafoneCash: {
      enabled: true,
      phoneNumber: '01012345678',
      instructions: 'Transfer the total order amount to this Vodafone Cash wallet number and attach the transfer receipt at checkout.',
    },
    instapay: {
      enabled: true,
      handle: 'aura@instapay',
      accountName: 'AURA Store EG',
      instructions: 'Transfer the amount via InstaPay app to IPA: aura@instapay and upload the screenshot.',
    },
    cod: {
      enabled: true,
      extraFee: '0',
      maxOrderLimit: '10000',
      instructions: 'Pay in cash upon delivery to your doorstep.',
    },
    visaMastercard: {
      enabled: true,
      gatewayName: 'Paymob / Stripe',
      merchantId: 'AURA-EGY-9921',
    },
    footerIcons: {
      showVisa: true,
      showMastercard: true,
      showVodafoneCash: true,
      showInstapay: true,
      showCod: true,
      showValu: true,
      showPremiumCard: false,
    },
  });

  // 2. Shipping & Governorates Rates State
  const [freeShippingLimit, setFreeShippingLimit] = useState(2000);
  const [premiumExtraFee, setPremiumExtraFee] = useState(100);
  const [standardDeliveryDays, setStandardDeliveryDays] = useState('2 - 5 Business Days');
  const [premiumDeliveryDays, setPremiumDeliveryDays] = useState('1 - 2 Business Days');

  const [govRates, setGovRates] = useState(
    Object.entries(GOVERNORATE_RATES).map(([name, data]) => ({
      name,
      rate: data.rate,
    }))
  );

  // 3. Social Media State
  const [socialLinks, setSocialLinks] = useState({
    facebook: { enabled: true, handle: 'aura.egy', url: 'https://facebook.com/aura.egy' },
    instagram: { enabled: true, handle: 'aura.egypt', url: 'https://instagram.com/aura.egypt' },
    tiktok: { enabled: true, handle: 'aura.official', url: 'https://tiktok.com/@aura.official' },
    whatsapp: { enabled: true, handle: '+20 123 456 7890', url: 'https://wa.me/201234567890' },
    youtube: { enabled: true, handle: 'AURA Egypt', url: 'https://youtube.com/@AURA.Egypt' },
    pinterest: { enabled: false, handle: 'aura_egypt', url: 'https://pinterest.com/aura_egypt' },
    x: { enabled: false, handle: 'aura_egypt', url: 'https://x.com/aura_egypt' },
  });

  // 4. Admin Security & Password State
  const [adminSecurity, setAdminSecurity] = useState({
    adminName: 'Super Admin',
    adminEmail: 'admin@aura.com.eg',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    showCurrentPass: false,
    showNewPass: false,
    twoFactorEnabled: true,
  });

  // 5. Store Contact & Hours State
  const [storeContact, setStoreContact] = useState({
    phone: '+20 100 000 0000',
    whatsappSupport: '+20 123 456 7890',
    email: 'support@aura.com.eg',
    workingDays: 'Sunday - Thursday',
    workingHours: '9:00 AM - 10:00 PM',
    address: 'Building 45, 90th Street, 5th Settlement, New Cairo, Egypt',
    city: 'Cairo, Egypt',
  });

  // 6. Top Announcement Banner State
  const [announcement, setAnnouncement] = useState({
    enabled: true,
    text: '🔥 FREE SHIPPING ON ORDERS OVER 2000 EGP! USE CODE: AURA20',
    bgColor: '#111827',
    textColor: '#C89A3D',
    link: '/shop',
  });

  // 7. Policies State
  const [policies, setPolicies] = useState({
    returnPolicy: 'We offer hassle-free returns & exchanges within 14 days of receiving your order. Items must be unworn and in original condition.',
    termsAndConditions: 'Welcome to AURA. By accessing our website, you agree to abide by our terms, privacy policies, and Egyptian consumer rights laws.',
    shippingPolicy: 'Standard shipping takes 2-5 business days across Egypt. Express shipping is delivered within 24-48 hours.',
    privacyPolicy: 'We respect your privacy and protect your personal data using enterprise SSL encryption.',
  });

  // 8. Journal Posts State
  const [journals, setJournals] = useState([
    {
      id: 'JRN-101',
      title: 'Embracing the Art of Slow Living',
      category: 'LIFESTYLE',
      date: 'MAY 20, 2024',
      description: 'In a fast-paced world, slow living invites us to pause, breathe, and find beauty in the little things.',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop',
      badgeIcon: 'paper.png',
      author: 'AURA Editorial',
    },
    {
      id: 'JRN-102',
      title: 'Crafted with Purpose',
      category: 'CRAFTSMANSHIP',
      date: 'MAY 10, 2024',
      description: 'Behind every piece is a story of thoughtful design, skilled hands, and timeless quality.',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
      badgeIcon: 'jewellary.png',
      author: 'Design Team',
    },
    {
      id: 'JRN-103',
      title: 'A New Chapter of Aura',
      category: 'INSPIRATION',
      date: 'APR 28, 2024',
      description: 'Our journey continues with a fresh perspective and a deep commitment to what matters.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
      badgeIcon: 'Perfect.png',
      author: 'Founder',
    },
  ]);

  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [editingJournal, setEditingJournal] = useState(null);
  const [journalForm, setJournalForm] = useState({
    title: '',
    category: 'LIFESTYLE',
    date: 'MAY 25, 2024',
    description: '',
    image: '',
    badgeIcon: 'paper.png',
    author: 'AURA Editorial',
  });

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleGlobalSave = (e) => {
    e?.preventDefault();
    triggerToast('All website settings updated and saved successfully! 💾✨');
  };

  const handleGovRateChange = (index, newRate) => {
    const updated = [...govRates];
    updated[index].rate = Number(newRate) || 0;
    setGovRates(updated);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!adminSecurity.currentPassword) {
      triggerToast('⚠️ Please enter your current password.');
      return;
    }
    if (adminSecurity.newPassword.length < 6) {
      triggerToast('⚠️ New password must be at least 6 characters.');
      return;
    }
    if (adminSecurity.newPassword !== adminSecurity.confirmPassword) {
      triggerToast('❌ New password and confirmation do not match!');
      return;
    }

    setAdminSecurity({
      ...adminSecurity,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    triggerToast('🔐 Admin password changed successfully!');
  };

  // Journal Modal Handlers
  const handleOpenAddJournal = () => {
    setEditingJournal(null);
    setJournalForm({
      title: '',
      category: 'LIFESTYLE',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase(),
      description: '',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop',
      badgeIcon: 'paper.png',
      author: 'AURA Editorial',
    });
    setIsJournalModalOpen(true);
  };

  const handleOpenEditJournal = (j) => {
    setEditingJournal(j);
    setJournalForm({
      title: j.title,
      category: j.category,
      date: j.date,
      description: j.description,
      image: j.image,
      badgeIcon: j.badgeIcon,
      author: j.author || 'AURA Editorial',
    });
    setIsJournalModalOpen(true);
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (editingJournal) {
      setJournals(journals.map((j) => (j.id === editingJournal.id ? { ...j, ...journalForm } : j)));
      triggerToast(`Journal article "${journalForm.title}" updated! 📝`);
    } else {
      const newJ = {
        id: `JRN-${Date.now().toString().slice(-4)}`,
        ...journalForm,
      };
      setJournals([newJ, ...journals]);
      triggerToast(`New Journal article "${journalForm.title}" created! ✨`);
    }
    setIsJournalModalOpen(false);
  };

  const handleDeleteJournal = (id, title) => {
    if (window.confirm(`Delete journal article "${title}"?`)) {
      setJournals(journals.filter((j) => j.id !== id));
      triggerToast(`Journal article "${title}" deleted. 🗑️`);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans text-gray-800 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-700 animate-bounce">
          <Sparkles size={16} className="text-[#C89A3D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-gray-400 mb-1">
            Dashboard &gt; <span className="text-gray-700 font-semibold">Settings</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Website Settings & Control</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure payment methods, shipping rates, social links, admin security, store contact & journal articles
          </p>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => triggerToast('Settings reset to last saved state. 🔄')}
            className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-xs transition-all cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleGlobalSave}
            className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-gray-900 bg-[#C89A3D] hover:bg-[#b58832] hover:text-white rounded-xl shadow-xs transition-all cursor-pointer"
          >
            <Save size={14} />
            <span>Save All Settings</span>
          </button>
        </div>
      </div>

      {/* ── Top Tabs Navigation Bar ── */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto">
        {SETTINGS_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={15} className={isActive ? 'text-[#C89A3D]' : 'text-gray-400'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: Payment Methods & Footer ── */}
      {activeTab === 'payment' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 1.1 Vodafone Cash */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 font-bold">
                    VC
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Vodafone Cash (فودافون كاش)</h3>
                    <p className="text-[11px] text-gray-400">Mobile Wallet Payment</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentSettings.vodafoneCash.enabled}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        vodafoneCash: { ...paymentSettings.vodafoneCash, enabled: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                  />
                  <span className="text-xs font-bold text-gray-700">
                    {paymentSettings.vodafoneCash.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Wallet Phone Number (رقم المحفظة)</label>
                  <input
                    type="text"
                    value={paymentSettings.vodafoneCash.phoneNumber}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        vodafoneCash: { ...paymentSettings.vodafoneCash, phoneNumber: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold font-mono focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Payment Instructions for Customer</label>
                  <textarea
                    rows={2}
                    value={paymentSettings.vodafoneCash.instructions}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        vodafoneCash: { ...paymentSettings.vodafoneCash, instructions: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>
              </div>
            </div>

            {/* 1.2 InstaPay */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 font-bold">
                    IP
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">InstaPay (انستاباي)</h3>
                    <p className="text-[11px] text-gray-400">Instant Bank Transfer</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentSettings.instapay.enabled}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        instapay: { ...paymentSettings.instapay, enabled: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                  />
                  <span className="text-xs font-bold text-gray-700">
                    {paymentSettings.instapay.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">InstaPay Address / IPA (عنوان انستاباي)</label>
                  <input
                    type="text"
                    value={paymentSettings.instapay.handle}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        instapay: { ...paymentSettings.instapay, handle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Payment Instructions for Customer</label>
                  <textarea
                    rows={2}
                    value={paymentSettings.instapay.instructions}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        instapay: { ...paymentSettings.instapay, instructions: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-700 focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>
              </div>
            </div>

            {/* 1.3 Cash on Delivery (COD) */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 font-bold">
                    COD
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Cash On Delivery (الدفع عند الاستلام)</h3>
                    <p className="text-[11px] text-gray-400">Pay cash to courier</p>
                  </div>
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentSettings.cod.enabled}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        cod: { ...paymentSettings.cod, enabled: e.target.checked },
                      })
                    }
                    className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                  />
                  <span className="text-xs font-bold text-gray-700">
                    {paymentSettings.cod.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">COD Extra Fee (EGP)</label>
                  <input
                    type="number"
                    value={paymentSettings.cod.extraFee}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        cod: { ...paymentSettings.cod, extraFee: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Max COD Order Limit (EGP)</label>
                  <input
                    type="number"
                    value={paymentSettings.cod.maxOrderLimit}
                    onChange={(e) =>
                      setPaymentSettings({
                        ...paymentSettings,
                        cod: { ...paymentSettings.cod, maxOrderLimit: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>
              </div>
            </div>

            {/* 1.4 Footer Payment Badges */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-sm font-bold text-gray-900">Footer Payment Icons (أيقونات طرق الدفع في الفوتر)</h3>
                <p className="text-[11px] text-gray-400">Choose which payment badges appear on the website footer</p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                {[
                  { key: 'showVisa', label: 'Visa Card 💳' },
                  { key: 'showMastercard', label: 'Mastercard 💳' },
                  { key: 'showVodafoneCash', label: 'Vodafone Cash 📱' },
                  { key: 'showInstapay', label: 'InstaPay ⚡' },
                  { key: 'showCod', label: 'Cash On Delivery 💵' },
                  { key: 'showValu', label: 'ValU Installments 🛍️' },
                ].map((item) => (
                  <label key={item.key} className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paymentSettings.footerIcons[item.key]}
                      onChange={(e) =>
                        setPaymentSettings({
                          ...paymentSettings,
                          footerIcons: {
                            ...paymentSettings.footerIcons,
                            [item.key]: e.target.checked,
                          },
                        })
                      }
                      className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                    />
                    <span className="font-semibold text-gray-800">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: Shipping & Governorates Rates ── */}
      {activeTab === 'shipping' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          {/* Free Shipping & Express Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs text-xs">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Free Shipping Limit (EGP)</label>
              <input
                type="number"
                value={freeShippingLimit}
                onChange={(e) => setFreeShippingLimit(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">Orders above this amount get 100% Free Shipping</span>
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Premium Shipping Extra Cost (EGP)</label>
              <input
                type="number"
                value={premiumExtraFee}
                onChange={(e) => setPremiumExtraFee(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">Extra fee added for express next-day delivery</span>
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Standard Shipping Time</label>
              <input
                type="text"
                value={standardDeliveryDays}
                onChange={(e) => setStandardDeliveryDays(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-semibold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Premium Express Shipping Time</label>
              <input
                type="text"
                value={premiumDeliveryDays}
                onChange={(e) => setPremiumDeliveryDays(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 font-semibold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>
          </div>

          {/* Governorate Shipping Rates Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Governorate Delivery Rates Table (أسعار الشحن لكل المحافظات)</h3>
                <p className="text-xs text-gray-400">Edit delivery fees for each Egyptian governorate</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const updated = govRates.map((g) => ({ ...g, rate: 60 }));
                  setGovRates(updated);
                  triggerToast('Set all governorate rates to 60 EGP base fee! 🚚');
                }}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                Set All to 60 EGP
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-100">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Governorate (المحافظة)</th>
                    <th className="py-3 px-4">Standard Shipping Cost (EGP)</th>
                    <th className="py-3 px-4">Premium Express Total (EGP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {govRates.map((gov, idx) => (
                    <tr key={gov.name} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-2.5 px-4 font-mono text-gray-400">{idx + 1}</td>
                      <td className="py-2.5 px-4 font-bold text-gray-900">{gov.name}</td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={gov.rate}
                            onChange={(e) => handleGovRateChange(idx, e.target.value)}
                            className="w-28 px-3 py-1.5 border border-gray-200 rounded-lg text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
                          />
                          <span className="font-semibold text-gray-500">EGP</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 font-bold text-purple-700">
                        {gov.rate + premiumExtraFee} EGP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 3: Social Media Links & Icons ── */}
      {activeTab === 'social' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-6 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Social Media Handles & Links (روابط التواصل الاجتماعي)</h3>
            <p className="text-xs text-gray-400 mt-0.5">Manage social icons and URLs displayed on the header & footer</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {Object.entries(socialLinks).map(([platform, data]) => (
              <div key={platform} className="p-4 bg-gray-50/70 border border-gray-200/80 rounded-xl flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900 capitalize text-sm">{platform}</span>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.enabled}
                      onChange={(e) =>
                        setSocialLinks({
                          ...socialLinks,
                          [platform]: { ...data, enabled: e.target.checked },
                        })
                      }
                      className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                    />
                    <span className="text-[11px] font-semibold text-gray-600">Show Icon</span>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-1">
                  <div>
                    <label className="block mb-1 text-[11px] font-medium text-gray-500">Handle / Tag</label>
                    <input
                      type="text"
                      value={data.handle}
                      onChange={(e) =>
                        setSocialLinks({
                          ...socialLinks,
                          [platform]: { ...data, handle: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-gray-800 font-medium focus:outline-none focus:border-[#C89A3D] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 text-[11px] font-medium text-gray-500">Full Profile URL</label>
                    <input
                      type="text"
                      value={data.url}
                      onChange={(e) =>
                        setSocialLinks({
                          ...socialLinks,
                          [platform]: { ...data, url: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-gray-800 font-mono focus:outline-none focus:border-[#C89A3D] bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB 4: Admin Security & Password ── */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {/* Change Password Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Key size={16} className="text-[#C89A3D]" />
                <span>Change Admin Password (تغيير كلمة سر الأدمن)</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Update your administrator account credentials</p>
            </div>

            <form onSubmit={handlePasswordChange} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-semibold text-gray-700">Admin Email</label>
                <input
                  type="email"
                  disabled
                  value={adminSecurity.adminEmail}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 font-mono font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">Current Password</label>
                <div className="relative">
                  <input
                    type={adminSecurity.showCurrentPass ? 'text' : 'password'}
                    placeholder="Enter current password"
                    value={adminSecurity.currentPassword}
                    onChange={(e) => setAdminSecurity({ ...adminSecurity, currentPassword: e.target.value })}
                    className="w-full pl-3.5 pr-10 py-2 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:border-[#C89A3D]"
                  />
                  <button
                    type="button"
                    onClick={() => setAdminSecurity({ ...adminSecurity, showCurrentPass: !adminSecurity.showCurrentPass })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {adminSecurity.showCurrentPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">New Password</label>
                <div className="relative">
                  <input
                    type={adminSecurity.showNewPass ? 'text' : 'password'}
                    placeholder="Enter new password (min 6 chars)"
                    value={adminSecurity.newPassword}
                    onChange={(e) => setAdminSecurity({ ...adminSecurity, newPassword: e.target.value })}
                    className="w-full pl-3.5 pr-10 py-2 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:border-[#C89A3D]"
                  />
                  <button
                    type="button"
                    onClick={() => setAdminSecurity({ ...adminSecurity, showNewPass: !adminSecurity.showNewPass })}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {adminSecurity.showNewPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">Confirm New Password</label>
                <input
                  type="password"
                  placeholder="Re-enter new password"
                  value={adminSecurity.confirmPassword}
                  onChange={(e) => setAdminSecurity({ ...adminSecurity, confirmPassword: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-200 text-gray-900 focus:outline-none focus:border-[#C89A3D]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ShieldCheck size={15} className="text-[#C89A3D]" />
                <span>Update Password</span>
              </button>
            </form>
          </div>

          {/* Security Features */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Security Preferences</h3>
              <p className="text-xs text-gray-400 mt-0.5">Two-factor authentication and login session safety</p>
            </div>

            <div className="flex flex-col gap-3 text-xs">
              <div className="p-3 bg-purple-50/70 border border-purple-100 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-purple-900 block">Two-Factor Authentication (2FA)</span>
                  <span className="text-[11px] text-purple-700">Require OTP code upon logging into admin panel</span>
                </div>
                <input
                  type="checkbox"
                  checked={adminSecurity.twoFactorEnabled}
                  onChange={(e) => setAdminSecurity({ ...adminSecurity, twoFactorEnabled: e.target.checked })}
                  className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
                />
              </div>

              <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-gray-900 block">Active Login Sessions</span>
                  <span className="text-[11px] text-gray-500">Currently logged in on 3 devices</span>
                </div>
                <button
                  type="button"
                  onClick={() => triggerToast('Logged out from all other active sessions! 🔐')}
                  className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Logout All Devices
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 5: Store Contact & Operating Hours ── */}
      {activeTab === 'contact' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-6 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Store Contact & Operating Hours (الارقام والمواعيد والايميل)</h3>
            <p className="text-xs text-gray-400 mt-0.5">Update public phone numbers, customer support email & working hours</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Store Contact Phone (رقم التليفون)</label>
              <input
                type="text"
                value={storeContact.phone}
                onChange={(e) => setStoreContact({ ...storeContact, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">WhatsApp Support Number (رقم الواتساب)</label>
              <input
                type="text"
                value={storeContact.whatsappSupport}
                onChange={(e) => setStoreContact({ ...storeContact, whatsappSupport: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Support Email (البريد الإلكتروني)</label>
              <input
                type="email"
                value={storeContact.email}
                onChange={(e) => setStoreContact({ ...storeContact, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-mono font-semibold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Working Days (أيام العمل)</label>
              <input
                type="text"
                value={storeContact.workingDays}
                onChange={(e) => setStoreContact({ ...storeContact, workingDays: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-semibold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Working Hours (مواعيد العمل)</label>
              <input
                type="text"
                value={storeContact.workingHours}
                onChange={(e) => setStoreContact({ ...storeContact, workingHours: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-semibold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Physical Address / HQ (العنوان)</label>
              <input
                type="text"
                value={storeContact.address}
                onChange={(e) => setStoreContact({ ...storeContact, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-medium focus:outline-none focus:border-[#C89A3D]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 6: Top Announcement Banner ── */}
      {activeTab === 'announcement' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Top Header Announcement Bar (الشريط الإعلاني الأعلى)</h3>
              <p className="text-xs text-gray-400">Display promo text or voucher notices across the top of every page</p>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={announcement.enabled}
                onChange={(e) => setAnnouncement({ ...announcement, enabled: e.target.checked })}
                className="w-4 h-4 accent-[#C89A3D] rounded cursor-pointer"
              />
              <span className="text-xs font-bold text-gray-700">
                {announcement.enabled ? 'Banner Active' : 'Banner Hidden'}
              </span>
            </label>
          </div>

          <div className="flex flex-col gap-4 text-xs">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Announcement Text</label>
              <input
                type="text"
                value={announcement.text}
                onChange={(e) => setAnnouncement({ ...announcement, text: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            {/* Live Banner Preview */}
            <div>
              <label className="block mb-1 font-semibold text-gray-500">Live Website Preview</label>
              <div
                className="p-3 text-center text-xs font-bold rounded-xl transition-all shadow-inner"
                style={{ backgroundColor: announcement.bgColor, color: announcement.textColor }}
              >
                {announcement.text}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 7: Store Policies & Terms ── */}
      {activeTab === 'policies' && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-6 animate-fadeIn">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Store Policies & Legal Terms (سياسات واسترجاع المتجر)</h3>
            <p className="text-xs text-gray-400 mt-0.5">Edit customer policies for returns, terms of service and shipping</p>
          </div>

          <div className="flex flex-col gap-4 text-xs">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Return & Exchange Policy (سياسة الاسترجاع)</label>
              <textarea
                rows={3}
                value={policies.returnPolicy}
                onChange={(e) => setPolicies({ ...policies, returnPolicy: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Terms & Conditions (الشروط والأحكام)</label>
              <textarea
                rows={3}
                value={policies.termsAndConditions}
                onChange={(e) => setPolicies({ ...policies, termsAndConditions: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:border-[#C89A3D]"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold text-gray-700">Shipping Policy (سياسة الشحن والتوصيل)</label>
              <textarea
                rows={3}
                value={policies.shippingPolicy}
                onChange={(e) => setPolicies({ ...policies, shippingPolicy: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:border-[#C89A3D]"
              />
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 8: Journal Posts & Articles ── */}
      {activeTab === 'journal' && (
        <div className="flex flex-col gap-6 animate-fadeIn">
          {/* Header & Add Button */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Manage Website Journal Articles (إدارة مقالات Journal)</h3>
              <p className="text-xs text-gray-400">Add, edit, or delete articles displayed on the Journal page</p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddJournal}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gray-900 hover:bg-black rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Plus size={15} className="text-[#C89A3D]" />
              <span>Add New Journal Article</span>
            </button>
          </div>

          {/* Journal Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {journals.map((j) => (
              <div key={j.id} className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden flex flex-col justify-between group">
                <div>
                  {/* Image */}
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-gray-100">
                    <img src={j.image} alt={j.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute left-3 top-3 px-2.5 py-1 bg-black/70 text-[#C89A3D] rounded-full text-[10px] font-bold tracking-wider">
                      {j.category}
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium">
                      <span>{j.date}</span>
                      <span>by {j.author}</span>
                    </div>

                    <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{j.title}</h4>
                    <p className="text-xs text-gray-600 line-clamp-2">{j.description}</p>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="p-4 pt-0 border-t border-gray-100/60 mt-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEditJournal(j)}
                    className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                    title="Edit Journal Article"
                  >
                    <Edit3 size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteJournal(j.id, j.title)}
                    className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Journal Article"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MODAL: Add / Edit Journal Article ── */}
      {isJournalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-gray-100 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <BookOpen size={18} className="text-[#C89A3D]" />
                <span>{editingJournal ? 'Edit Journal Article' : 'Create New Journal Article'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsJournalModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveJournal} className="flex flex-col gap-4 text-xs">
              <div>
                <label className="block mb-1 font-semibold text-gray-700">Article Title (عنوان المقال)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Embracing the Art of Slow Living"
                  value={journalForm.title}
                  onChange={(e) => setJournalForm({ ...journalForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-bold focus:outline-none focus:border-[#C89A3D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Category (التصنيف)</label>
                  <select
                    value={journalForm.category}
                    onChange={(e) => setJournalForm({ ...journalForm, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-gray-800 font-bold focus:outline-none focus:border-[#C89A3D] cursor-pointer"
                  >
                    <option value="LIFESTYLE">LIFESTYLE</option>
                    <option value="STYLE">STYLE</option>
                    <option value="CRAFTSMANSHIP">CRAFTSMANSHIP</option>
                    <option value="INSPIRATION">INSPIRATION</option>
                    <option value="NEWS">NEWS</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 font-semibold text-gray-700">Publication Date (التاريخ)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. MAY 20, 2024"
                    value={journalForm.date}
                    onChange={(e) => setJournalForm({ ...journalForm, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-semibold focus:outline-none focus:border-[#C89A3D]"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">Cover Image URL (رابط صورة الغلاف)</label>
                <input
                  type="text"
                  required
                  placeholder="https://..."
                  value={journalForm.image}
                  onChange={(e) => setJournalForm({ ...journalForm, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-900 font-mono text-[11px] focus:outline-none focus:border-[#C89A3D]"
                />
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">Badge Icon Type</label>
                <select
                  value={journalForm.badgeIcon}
                  onChange={(e) => setJournalForm({ ...journalForm, badgeIcon: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-gray-800 font-medium focus:outline-none focus:border-[#C89A3D] cursor-pointer"
                >
                  <option value="paper.png">Paper / Lifestyle Icon</option>
                  <option value="jewellary.png">Jewellery / Craftsmanship Icon</option>
                  <option value="Perfect.png">Star / Inspiration Icon</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 font-semibold text-gray-700">Short Summary / Description (الوصف والمقدمة)</label>
                <textarea
                  rows={3}
                  required
                  placeholder="In a fast-paced world, slow living invites us to pause..."
                  value={journalForm.description}
                  onChange={(e) => setJournalForm({ ...journalForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:border-[#C89A3D]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-gray-100 mt-2">
                <button
                  type="button"
                  onClick={() => setIsJournalModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#C89A3D] hover:bg-[#b58832] rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Save size={14} />
                  <span>{editingJournal ? 'Update Article' : 'Publish Journal Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
