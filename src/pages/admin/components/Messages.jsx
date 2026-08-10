import { useState, useEffect, useMemo } from 'react';
import {
  MessageSquare,
  Mail,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Archive,
  Trash2,
  Eye,
  Send,
  Sparkles,
  User,
  Phone,
  Calendar,
  AlertCircle,
  Check,
  X,
  RotateCcw,
} from 'lucide-react';

const INITIAL_MESSAGES = [
  {
    id: 'MSG-8821',
    name: 'Salma Mansour',
    email: 'salma.mansour@gmail.com',
    phone: '+20 100 234 5678',
    subject: 'Inquiry about Ancient Collection Restock',
    message: 'Hello AURA team! I loved the Ancient Pharaoh Hoodie. When will size L be back in stock?',
    status: 'Unread',
    priority: 'High',
    createdAt: '2024-05-31T14:20:00Z',
    dateFormatted: 'May 31, 2024, 02:20 PM',
  },
  {
    id: 'MSG-8820',
    name: 'Karim Tawfik',
    email: 'karim.tawfik@gmail.com',
    phone: '+20 111 876 5432',
    subject: 'Order Shipment Status #ORD-1014',
    message: 'Hi, I placed an order yesterday for Cairo delivery. Could you please check if it was handed over to the courier?',
    status: 'Unread',
    priority: 'Normal',
    createdAt: '2024-05-30T18:45:00Z',
    dateFormatted: 'May 30, 2024, 06:45 PM',
  },
  {
    id: 'MSG-8819',
    name: 'Mariam Ibrahim',
    email: 'mariam.ibrahim@yahoo.com',
    phone: '+20 122 345 6789',
    subject: 'Collaboration & Wholesale Request',
    message: 'We operate a luxury boutique in Alexandria and would love to discuss carrying AURA streetwear pieces.',
    status: 'Replied',
    priority: 'Normal',
    createdAt: '2024-05-29T11:15:00Z',
    dateFormatted: 'May 29, 2024, 11:15 AM',
  },
  {
    id: 'MSG-8818',
    name: 'Omar El-Sayed',
    email: 'omar.elsayed@gmail.com',
    phone: '+20 106 554 3321',
    subject: 'Size Exchange Assistance',
    message: 'I received my T-Shirt today in size XL but it is slightly too big. How can I request an exchange for size L?',
    status: 'Replied',
    priority: 'Normal',
    createdAt: '2024-05-28T09:30:00Z',
    dateFormatted: 'May 28, 2024, 09:30 AM',
  },
  {
    id: 'MSG-8817',
    name: 'Dina Farouk',
    email: 'dina.farouk@hotmail.com',
    phone: '+20 100 998 8776',
    subject: 'Payment Receipt Attachment Help',
    message: 'I made an InstaPay transfer for Order #ORD-1009. Please confirm receipt.',
    status: 'Archived',
    priority: 'Low',
    createdAt: '2024-05-25T16:10:00Z',
    dateFormatted: 'May 25, 2024, 04:10 PM',
  },
];

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [toastMessage, setToastMessage] = useState(null);

  // View / Reply Modal
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  // Load from localStorage and merge with INITIAL_MESSAGES
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('aura_contact_messages') || '[]');
      setMessages([...stored, ...INITIAL_MESSAGES]);
    } catch {
      setMessages(INITIAL_MESSAGES);
    }
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Stats
  const totalCount = messages.length;
  const unreadCount = messages.filter((m) => m.status === 'Unread').length;
  const repliedCount = messages.filter((m) => m.status === 'Replied').length;
  const archivedCount = messages.filter((m) => m.status === 'Archived').length;

  // Filtered Messages
  const filteredMessages = useMemo(() => {
    return messages.filter((m) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q);

      const matchesTab =
        activeTab === 'All' ||
        (activeTab === 'Unread' && m.status === 'Unread') ||
        (activeTab === 'Replied' && m.status === 'Replied') ||
        (activeTab === 'Archived' && m.status === 'Archived');

      const matchesStatus = statusFilter === 'All Status' || m.status === statusFilter;

      return matchesSearch && matchesTab && matchesStatus;
    });
  }, [messages, searchQuery, activeTab, statusFilter]);

  // Actions
  const handleMarkAsRead = (id) => {
    const updated = messages.map((m) => (m.id === id ? { ...m, status: 'Read' } : m));
    setMessages(updated);
    localStorage.setItem('aura_contact_messages', JSON.stringify(updated.filter((m) => m.id.startsWith('MSG-USER'))));
    triggerToast('Message marked as Read. 👁️');
  };

  const handleArchive = (id) => {
    const updated = messages.map((m) => (m.id === id ? { ...m, status: 'Archived' } : m));
    setMessages(updated);
    triggerToast('Message archived. 📦');
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete message from "${name}"?`)) {
      const updated = messages.filter((m) => m.id !== id);
      setMessages(updated);
      triggerToast(`Message from "${name}" deleted. 🗑️`);
    }
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const updated = messages.map((m) => (m.id === selectedMessage.id ? { ...m, status: 'Replied' } : m));
    setMessages(updated);
    triggerToast(`Reply sent to ${selectedMessage.email}! 📧✨`);
    setReplyText('');
    setSelectedMessage(null);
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

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-gray-400 mb-1">
            Dashboard &gt; <span className="text-gray-700 font-semibold">Messages</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Customer Contact Messages</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage inquiries, feedback, and messages submitted from the website Contact Us form
          </p>
        </div>
      </div>

      {/* ── 4 KPI Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-medium text-gray-500">Total Messages</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-1">{totalCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <MessageSquare size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-medium text-gray-500">Unread Inquiries</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">{unreadCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-medium text-gray-500">Replied Messages</span>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">{repliedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle size={20} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-medium text-gray-500">Archived Messages</span>
            <p className="text-2xl font-extrabold text-gray-600 mt-1">{archivedCount}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center">
            <Archive size={20} />
          </div>
        </div>
      </div>

      {/* ── Status Tabs ── */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto">
        {['All', 'Unread', 'Replied', 'Archived'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? 'bg-gray-900 text-white shadow-xs'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[260px]">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search messages by sender name, email, subject, or message text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#C89A3D] text-gray-700 placeholder-gray-400 bg-gray-50/50"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-gray-200 rounded-xl bg-gray-50/50 text-gray-700 focus:outline-none focus:border-[#C89A3D] cursor-pointer"
        >
          <option value="All Status">All Status</option>
          <option value="Unread">Unread</option>
          <option value="Replied">Replied</option>
          <option value="Archived">Archived</option>
        </select>
      </div>

      {/* ── Table Container ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 font-medium">
                <th className="py-3.5 px-4">Sender</th>
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Message Snippet</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredMessages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-400 text-xs">
                    No customer messages found matching your search.
                  </td>
                </tr>
              ) : (
                filteredMessages.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50/60 transition-colors">
                    {/* Sender */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#C89A3D]/20 text-[#C89A3D] flex items-center justify-center font-bold text-xs shrink-0">
                          {m.name?.[0] || 'U'}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900 text-xs">{m.name}</span>
                          <span className="text-[11px] text-gray-400 font-mono">{m.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="py-3.5 px-4 font-semibold text-gray-800">{m.subject}</td>

                    {/* Snippet */}
                    <td className="py-3.5 px-4 text-gray-500 line-clamp-1 max-w-[240px]">{m.message}</td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-gray-500 text-[11px] whitespace-nowrap">{m.dateFormatted}</td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      {m.status === 'Unread' && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                          ● Unread
                        </span>
                      )}
                      {m.status === 'Replied' && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          ✓ Replied
                        </span>
                      )}
                      {m.status === 'Archived' && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">
                          📦 Archived
                        </span>
                      )}
                      {m.status === 'Read' && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                          👁️ Read
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (m.status === 'Unread') handleMarkAsRead(m.id);
                            setSelectedMessage(m);
                          }}
                          className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                          title="View & Reply"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleArchive(m.id)}
                          className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
                          title="Archive Message"
                        >
                          <Archive size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(m.id, m.name)}
                          className="p-1.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Message"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── View & Reply Modal ── */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white w-full max-w-xl rounded-2xl p-6 shadow-2xl border border-gray-100 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Mail size={18} className="text-[#C89A3D]" />
                <span>Message Details from {selectedMessage.name}</span>
              </h3>
              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Sender Meta Box */}
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-between text-xs">
              <div className="flex flex-col">
                <span className="font-bold text-gray-900">{selectedMessage.name}</span>
                <span className="text-gray-500 font-mono">{selectedMessage.email}</span>
                {selectedMessage.phone && <span className="text-gray-400">{selectedMessage.phone}</span>}
              </div>
              <span className="text-[11px] text-gray-400 font-medium">{selectedMessage.dateFormatted}</span>
            </div>

            {/* Subject & Full Message */}
            <div className="flex flex-col gap-2">
              <h4 className="font-bold text-gray-900 text-sm">{selectedMessage.subject}</h4>
              <div className="p-4 bg-amber-50/40 border border-amber-100 rounded-xl text-xs text-gray-800 leading-relaxed font-sans">
                "{selectedMessage.message}"
              </div>
            </div>

            {/* Reply Form */}
            <form onSubmit={handleSendReply} className="flex flex-col gap-3 text-xs border-t border-gray-100 pt-3 mt-1">
              <label className="block font-semibold text-gray-700">Write Email Reply to {selectedMessage.email}</label>
              <textarea
                rows={3}
                required
                placeholder="Type your response to the customer here..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:border-[#C89A3D]"
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedMessage(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#C89A3D] hover:bg-[#b58832] rounded-xl shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Send size={14} />
                  <span>Send Reply Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
