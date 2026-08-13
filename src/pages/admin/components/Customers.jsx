import React, { useState, useEffect, useMemo } from 'react';
import * as XLSX from 'xlsx';
import {
  Search,
  Eye,
  Pencil,
  KeyRound,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Users,
  UserPlus,
  ShoppingBag,
  DollarSign,
  Filter,
  Download,
  Plus,
  ArrowUpDown,
} from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

/* ─────────────────────── Design tokens ─────────────────────── */
const GOLD = '#d99a3f';
const GOLD_DARK = '#c98a2e';

const SAMPLE_AVATAR_PHOTOS = [
  'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=60',
];

function Avatar({ name = 'U', idx = 0, size = 32 }) {
  const [imgError, setImgError] = useState(false);
  const safeName = name || 'U';
  const hue = (safeName.charCodeAt(0) * 47) % 360;
  const initials = safeName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const photo = SAMPLE_AVATAR_PHOTOS[idx % SAMPLE_AVATAR_PHOTOS.length];

  if (!imgError) {
    return (
      <img
        src={photo}
        alt={name}
        onError={() => setImgError(true)}
        style={{ width: size, height: size }}
        className="rounded-full object-cover shrink-0"
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `hsl(${hue} 60% 92%)`,
        color: `hsl(${hue} 55% 38%)`,
      }}
      className="rounded-full flex items-center justify-center font-semibold shrink-0"
    >
      {initials}
    </div>
  );
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

const STATUS_DISPLAY = { Active: 'Active', Blocked: 'Inactive' };
const VIP_THRESHOLD = 20000;

function SortHeader({ label, sortKey, sortConfig, onSort, align = 'left' }) {
  const isActive = sortConfig.key === sortKey;
  return (
    <button
      type="button"
      onClick={() => onSort(sortKey)}
      className={`flex items-center gap-1 font-medium text-xs uppercase tracking-wide select-none ${
        align === 'right' ? 'ml-auto' : ''
      }`}
      style={{ color: isActive ? 'var(--admin-text)' : 'var(--admin-text-secondary)' }}
    >
      <span>{label}</span>
      <ArrowUpDown
        size={11}
        style={{
          opacity: isActive ? 1 : 0.4,
          transform: isActive && sortConfig.direction === 'desc' ? 'scaleY(-1)' : 'none',
        }}
      />
    </button>
  );
}

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const [newCustomerForm, setNewCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    governorate: 'Cairo',
    status: 'Active',
  });

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    const data = getAdminData();
    if (data && data.customers) {
      setCustomers(data.customers);
    }
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  /* ── Filtering ── */
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      if (!customer) return false;
      const q = (search || '').toLowerCase();

      const nameStr = (customer.name || `${customer.firstName || ''} ${customer.lastName || ''}`).trim() || 'Customer';
      const emailStr = customer.email || '';
      const phoneStr = customer.phone || '';
      const idStr = customer.id || '';

      const matchesSearch =
        nameStr.toLowerCase().includes(q) ||
        emailStr.toLowerCase().includes(q) ||
        phoneStr.includes(search) ||
        idStr.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'All' || (customer.status || 'Active') === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  /* ── Sorting ── */
  const sortedCustomers = useMemo(() => {
    if (!sortConfig.key) return filteredCustomers;
    const sorted = [...filteredCustomers].sort((a, b) => {
      let aVal, bVal;
      switch (sortConfig.key) {
        case 'name':
          aVal = (a.name || `${a.firstName || ''} ${a.lastName || ''}`).trim();
          bVal = (b.name || `${b.firstName || ''} ${b.lastName || ''}`).trim();
          break;
        case 'email':
          aVal = a.email || '';
          bVal = b.email || '';
          break;
        case 'phone':
          aVal = a.phone || '';
          bVal = b.phone || '';
          break;
        case 'ordersCount':
          aVal = a.ordersCount || 0;
          bVal = b.ordersCount || 0;
          break;
        case 'totalPurchases':
          aVal = a.totalPurchases || 0;
          bVal = b.totalPurchases || 0;
          break;
        case 'joinedDate':
          aVal = new Date(a.joinedDate || a.registeredAt || 0).getTime() || 0;
          bVal = new Date(b.joinedDate || b.registeredAt || 0).getTime() || 0;
          break;
        case 'status':
          aVal = a.status || 'Active';
          bVal = b.status || 'Active';
          break;
        default:
          return 0;
      }
      if (typeof aVal === 'string') {
        return sortConfig.direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [filteredCustomers, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
  };

  const totalPages = Math.ceil(sortedCustomers.length / ITEMS_PER_PAGE) || 1;
  const paginatedCustomers = sortedCustomers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  /* ── Stats ── */
  const totalCustomers = customers.length;
  const purchasingCount = customers.filter((c) => (c.ordersCount || 0) > 0).length;
  const topSpend = customers.reduce((max, c) => Math.max(max, c.totalPurchases || 0), 0);

  const newThisMonth = useMemo(() => {
    const now = new Date();
    const withRealJoin = customers.filter((c) => c.joinedDate);
    if (withRealJoin.length === 0) return Math.floor(totalCustomers * 0.15) || 2;
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const count = withRealJoin.filter((c) => new Date(c.joinedDate) >= thirtyDaysAgo).length;
    return count || Math.floor(totalCustomers * 0.15) || 2;
  }, [customers, totalCustomers]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  /* ── Create customer ── */
  const handleCreateCustomerSubmit = (e) => {
    e.preventDefault();
    if (!newCustomerForm.name || !newCustomerForm.email) return;

    const newCustomer = {
      id: `#CUST-${1000 + customers.length + 1}`,
      name: newCustomerForm.name,
      email: newCustomerForm.email,
      phone: newCustomerForm.phone || '+20 100 123 4567',
      governorate: newCustomerForm.governorate,
      status: newCustomerForm.status,
      ordersCount: 0,
      totalPurchases: 0,
      joinedDate: new Date().toISOString(),
    };

    setCustomers([newCustomer, ...customers]);
    setShowCreateModal(false);
    setNewCustomerForm({ name: '', email: '', phone: '', governorate: 'Cairo', status: 'Active' });
  };

  /* ── Edit customer ── */
  const handleSaveEdit = () => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === editingCustomer.id ? editingCustomer : c))
    );
    setEditingCustomer(null);
  };

  /* ── Delete customer ── */
  const handleDeleteCustomer = (customerId) => {
    if (window.confirm(`Are you sure you want to delete customer ${customerId}?`)) {
      setCustomers((prev) => prev.filter((c) => c.id !== customerId));
    }
  };

  /* ── Reset password (mock) ── */
  const handleResetPassword = (customer) => {
    window.alert(`Password reset link sent to ${customer.email}`);
  };

  /* ── Export to Excel ── */
  const handleExportCustomers = () => {
    if (sortedCustomers.length === 0) return;

    const rows = sortedCustomers.map((c) => ({
      ID: c.id,
      Name: c.name,
      Email: c.email,
      Phone: c.phone || '',
      Governorate: c.governorate || '',
      'Total Orders': c.ordersCount || 0,
      'Total Spent (EGP)': c.totalPurchases || 0,
      'Joined Date': c.joinedDate ? new Date(c.joinedDate).toLocaleDateString() : '',
      Status: STATUS_DISPLAY[c.status] || c.status,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const colWidths = Object.keys(rows[0] || {}).map((key) => ({
      wch: Math.max(key.length, ...rows.map((r) => String(r[key] ?? '').length)) + 2,
    }));
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Customers');

    const dateStamp = new Date().toISOString().slice(0, 10);
    const isFiltered = statusFilter !== 'All' || search.trim() !== '';
    const suffix = isFiltered ? '-filtered' : '';

    XLSX.writeFile(workbook, `customers-export${suffix}-${dateStamp}.xlsx`);
  };

  /* Pagination number list with ellipsis */
  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 3) return [1, 2, 3, '...', totalPages];
    if (currentPage >= totalPages - 2) return [1, '...', totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage, '...', totalPages];
  }, [totalPages, currentPage]);

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>
      {/* ══ Header ══════════════════════════════════════════════════ */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-text)', letterSpacing: '-0.01em' }}>
            Customers
          </h1>
          <p className="text-xs mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
            Manage and view all registered customers
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-[10px] text-white transition-opacity hover:opacity-90 shadow-sm"
          style={{ background: GOLD }}
        >
          <Plus size={15} />
          <span>Add Customer</span>
        </button>
      </div>

      {/* ══ Metric Cards ════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Customers */}
        <div
          className="p-5 rounded-[14px] flex items-start gap-3"
          style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
        >
          <div className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: '#ecebfd', color: '#6d5cf0' }}>
            <Users size={18} />
          </div>
          <div>
            <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>Total Customers</p>
            <h3 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--admin-text)' }}>{totalCustomers.toLocaleString()}</h3>
            <p className="text-[11px]">
              <span className="font-semibold" style={{ color: '#1f9a68' }}>+12.1%</span>{' '}
              <span style={{ color: 'var(--admin-text-secondary)' }}>vs last 30 days</span>
            </p>
          </div>
        </div>

        {/* Card 2: New This Month */}
        <div
          className="p-5 rounded-[14px] flex items-start gap-3"
          style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
        >
          <div className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: '#e3f8ec', color: '#22b573' }}>
            <UserPlus size={18} />
          </div>
          <div>
            <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>New This Month</p>
            <h3 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--admin-text)' }}>{newThisMonth.toLocaleString()}</h3>
            <p className="text-[11px]">
              <span className="font-semibold" style={{ color: '#1f9a68' }}>+8.3%</span>{' '}
              <span style={{ color: 'var(--admin-text-secondary)' }}>vs last 30 days</span>
            </p>
          </div>
        </div>

        {/* Card 3: Purchasing Customers */}
        <div
          className="p-5 rounded-[14px] flex items-start gap-3"
          style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
        >
          <div className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: '#fdeee0', color: '#f0a45c' }}>
            <ShoppingBag size={18} />
          </div>
          <div>
            <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>Purchasing Customers</p>
            <h3 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--admin-text)' }}>{purchasingCount.toLocaleString()}</h3>
            <p className="text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>Made at least one purchase</p>
          </div>
        </div>

        {/* Card 4: Top Spender */}
        <div
          className="p-5 rounded-[14px] flex items-start gap-3"
          style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
        >
          <div className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: '#e3f8ec', color: '#189a5c' }}>
            <DollarSign size={18} />
          </div>
          <div>
            <p className="text-[13px] font-medium mb-1" style={{ color: 'var(--admin-text-secondary)' }}>Top Spender</p>
            <h3 className="text-2xl font-bold mb-1.5" style={{ color: 'var(--admin-text)' }}>
              EGP {topSpend.toLocaleString()}
            </h3>
            <p className="text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>Total spent by a customer</p>
          </div>
        </div>
      </div>

      {/* ══ Filter Bar ══════════════════════════════════════════════ */}
      <div
        className="p-3.5 rounded-[14px] flex flex-wrap items-center justify-between gap-3"
        style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
      >
        <div className="relative flex-1 min-w-[240px] max-w-[440px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
          <input
            type="text"
            placeholder="Search by name, email, phone or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-[10px] focus:outline-none"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
          >
            <Filter size={13} />
            <span>Filter</span>
          </button>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-xs rounded-[10px] focus:outline-none cursor-pointer"
              style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Blocked">Inactive</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
          </div>

          <button
            type="button"
            onClick={handleExportCustomers}
            disabled={sortedCustomers.length === 0}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
            title="Export currently filtered customers to Excel"
          >
            <Download size={13} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* ══ Table ═══════════════════════════════════════════════════ */}
      <div
        className="rounded-[14px] flex flex-col overflow-hidden"
        style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}
      >
        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-[980px] text-sm" style={{ color: 'var(--admin-text)' }}>
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--admin-border)' }}>
                <th className="text-left p-4 pl-5">
                  <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--admin-text-secondary)' }}>ID</span>
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Customer" sortKey="name" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Email" sortKey="email" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Phone" sortKey="phone" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Total Orders" sortKey="ordersCount" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Total Spent" sortKey="totalPurchases" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Joined Date" sortKey="joinedDate" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-left p-4">
                  <SortHeader label="Status" sortKey="status" sortConfig={sortConfig} onSort={handleSort} />
                </th>
                <th className="text-right p-4 pr-5">
                  <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--admin-text-secondary)' }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedCustomers.length > 0 ? (
                paginatedCustomers.map((customer, idx) => {
                  const displayName = (customer.name || `${customer.firstName || ''} ${customer.lastName || ''}`).trim() || 'Customer';
                  const isActive = (customer.status || 'Active') === 'Active';
                  const isVip = (customer.totalPurchases || 0) >= VIP_THRESHOLD;
                  return (
                    <tr
                      key={customer.id || customer.email || idx}
                      className="border-b last:border-b-0 hover:bg-black/5 transition-colors"
                      style={{ borderColor: 'var(--admin-border)' }}
                    >
                      <td className="p-4 pl-5 text-xs font-bold" style={{ color: 'var(--admin-text)' }}>
                        {customer.id || `CUS-${idx + 1}`}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={displayName} idx={idx} size={32} />
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-xs">{displayName}</span>
                            {isVip && (
                              <span
                                className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                                style={{ background: '#fdeee0', color: GOLD_DARK }}
                              >
                                VIP
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-xs">{customer.email || 'N/A'}</td>
                      <td className="p-4 text-xs" style={{ color: 'var(--admin-text-secondary)' }}>{customer.phone || 'N/A'}</td>
                      <td className="p-4 text-xs">{customer.ordersCount || 0}</td>
                      <td className="p-4 text-xs font-semibold">EGP {(customer.totalPurchases || 0).toLocaleString()}</td>
                      <td className="p-4 text-xs" style={{ color: 'var(--admin-text-secondary)' }}>{formatDate(customer.joinedDate || customer.registeredAt)}</td>
                      <td className="p-4">
                        <span
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                          style={{
                            background: isActive ? 'var(--admin-green-bg)' : '#f1f2f4',
                            color: isActive ? 'var(--admin-green)' : 'var(--admin-text-secondary)',
                          }}
                        >
                          {STATUS_DISPLAY[customer.status] || customer.status}
                        </span>
                      </td>
                      <td className="p-4 pr-5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedCustomer(customer)}
                            className="p-1.5 rounded-[7px] hover:bg-gray-100 transition-colors"
                            style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                            title="View Details"
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            onClick={() => setEditingCustomer({ ...customer })}
                            className="p-1.5 rounded-[7px] hover:bg-gray-100 transition-colors"
                            style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                            title="Edit Customer"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => handleResetPassword(customer)}
                            className="p-1.5 rounded-[7px] hover:bg-gray-100 transition-colors"
                            style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                            title="Send Password Reset"
                          >
                            <KeyRound size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteCustomer(customer.id)}
                            className="p-1.5 rounded-[7px] hover:bg-rose-100 transition-colors"
                            style={{ border: '1px solid #fbdada', color: '#d13f3b', background: '#feecec' }}
                            title="Delete Customer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-sm" style={{ color: 'var(--admin-text-secondary)' }}>
                    No customers found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t flex items-center justify-between text-xs flex-wrap gap-3" style={{ borderColor: 'var(--admin-border)', color: 'var(--admin-text-secondary)' }}>
          <div>
            Showing {sortedCustomers.length === 0 ? 0 : Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, sortedCustomers.length)} to{' '}
            {Math.min(currentPage * ITEMS_PER_PAGE, sortedCustomers.length)} of {sortedCustomers.length.toLocaleString()} customers
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
              style={{ border: '1px solid var(--admin-border)' }}
            >
              <ChevronLeft size={14} />
            </button>

            {pageNumbers.map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === 'number' && handlePageChange(p)}
                disabled={p === '...'}
                className="w-7 h-7 rounded-[8px] flex items-center justify-center text-xs font-semibold transition-colors"
                style={{
                  background: currentPage === p ? GOLD : 'transparent',
                  color: currentPage === p ? '#ffffff' : 'var(--admin-text)',
                  border: currentPage === p ? 'none' : p === '...' ? 'none' : '1px solid var(--admin-border)',
                  cursor: p === '...' ? 'default' : 'pointer',
                }}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
              style={{ border: '1px solid var(--admin-border)' }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ══ Modal: Add Customer ════════════════════════════════════════ */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-lg rounded-[16px] p-6 shadow-2xl flex flex-col gap-4"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', fontFamily: 'var(--admin-font)' }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-base font-bold" style={{ color: 'var(--admin-text)' }}>Add Customer</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCustomerSubmit} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mona Sameh"
                  value={newCustomerForm.name}
                  onChange={(e) => setNewCustomerForm({ ...newCustomerForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="mona@gmail.com"
                    value={newCustomerForm.email}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>Phone</label>
                  <input
                    type="text"
                    placeholder="+20 101 234 5678"
                    value={newCustomerForm.phone}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>Governorate</label>
                  <input
                    type="text"
                    placeholder="Cairo"
                    value={newCustomerForm.governorate}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, governorate: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>Status</label>
                  <select
                    value={newCustomerForm.status}
                    onChange={(e) => setNewCustomerForm({ ...newCustomerForm, status: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  >
                    <option value="Active">Active</option>
                    <option value="Blocked">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-4 pt-3 border-t" style={{ borderColor: 'var(--admin-border)' }}>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-[8px] font-medium"
                  style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-[8px] font-medium text-white" style={{ background: GOLD }}>
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══ Modal: Edit Customer ═══════════════════════════════════════ */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-md rounded-[16px] p-5 shadow-xl flex flex-col gap-4"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', fontFamily: 'var(--admin-font)' }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-sm font-bold">Edit Customer: {editingCustomer.id}</h3>
              <button onClick={() => setEditingCustomer(null)} className="p-1 rounded-full hover:bg-gray-100">
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Full Name</label>
                <input
                  type="text"
                  value={editingCustomer.name}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Email</label>
                <input
                  type="email"
                  value={editingCustomer.email}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Phone</label>
                <input
                  type="text"
                  value={editingCustomer.phone || ''}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Status</label>
                <select
                  value={editingCustomer.status}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  <option value="Active">Active</option>
                  <option value="Blocked">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-3 pt-3 border-t" style={{ borderColor: 'var(--admin-border)' }}>
                <button
                  onClick={() => setEditingCustomer(null)}
                  className="px-3 py-1.5 rounded-[8px]"
                  style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-4 py-1.5 rounded-[8px] font-semibold text-white"
                  style={{ background: GOLD }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ Customer Detail Modal ═══════════════════════════════════════ */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            className="w-full max-w-md overflow-hidden rounded-[14px] shadow-xl flex flex-col"
            style={{ background: 'var(--admin-bg)', color: 'var(--admin-text)', fontFamily: 'var(--admin-font)' }}
          >
            <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-lg font-bold">Customer Details</h3>
              <button onClick={() => setSelectedCustomer(null)} className="p-2 rounded-full hover:bg-black/10 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <Avatar name={selectedCustomer.name} idx={customers.indexOf(selectedCustomer)} size={64} />
                <div>
                  <h3 className="text-xl font-bold">{selectedCustomer.name}</h3>
                  <span
                    className="text-[12px] font-medium px-2.5 py-0.5 rounded-full inline-block mt-1"
                    style={{
                      background: selectedCustomer.status === 'Active' ? 'var(--admin-green-bg)' : '#f1f2f4',
                      color: selectedCustomer.status === 'Active' ? 'var(--admin-green)' : 'var(--admin-text-secondary)',
                    }}
                  >
                    {STATUS_DISPLAY[selectedCustomer.status] || selectedCustomer.status}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border flex flex-col gap-2" style={{ borderColor: 'var(--admin-border)', background: 'var(--admin-bg-secondary)' }}>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--admin-text-secondary)' }}>Email</span>
                    <span className="font-medium">{selectedCustomer.email}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--admin-text-secondary)' }}>Phone</span>
                    <span className="font-medium">{selectedCustomer.phone}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--admin-text-secondary)' }}>Governorate</span>
                    <span className="font-medium">{selectedCustomer.governorate || 'Cairo'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: 'var(--admin-text-secondary)' }}>Joined</span>
                    <span className="font-medium">{formatDate(selectedCustomer.joinedDate)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border text-center" style={{ borderColor: 'var(--admin-border)', background: 'var(--admin-bg-secondary)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--admin-text-secondary)' }}>Total Orders</p>
                    <h4 className="text-2xl font-bold">{selectedCustomer.ordersCount}</h4>
                  </div>
                  <div className="p-4 rounded-xl border text-center" style={{ borderColor: 'var(--admin-border)', background: 'var(--admin-bg-secondary)' }}>
                    <p className="text-xs mb-1" style={{ color: 'var(--admin-text-secondary)' }}>Total Spent</p>
                    <h4 className="text-xl font-bold mt-1">{(selectedCustomer.totalPurchases || 0).toLocaleString()} EGP</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}