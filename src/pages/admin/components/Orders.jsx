import { useState, useMemo, useRef, useEffect } from 'react';
import * as XLSX from 'xlsx';
import {
  Search,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Upload,
  Plus,
  Filter,
  RotateCcw,
  Calendar as CalendarIcon,
  ShoppingBag,
  Clock,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  X,
  CreditCard,
  User,
  MapPin,
  Check,
  Edit2,
  Trash2,
} from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

/* ─────────────────────── Sparkline SVG helper ─────────────────────── */
function Sparkline({ color = '#5b8def' }) {
  return (
    <svg className="w-12 h-6 overflow-visible shrink-0" viewBox="0 0 50 25" fill="none">
      <path
        d="M 2 18 Q 12 22, 20 14 T 38 12 T 48 4"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ─────────────────────── Customer Avatar ─────────────────────── */
function Avatar({ name = 'U', size = 30 }) {
  const safeName = name || 'U';
  const initials = safeName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const hue = (safeName.charCodeAt(0) * 47) % 360;
  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold shrink-0 select-none"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `hsl(${hue} 60% 92%)`,
        color: `hsl(${hue} 55% 38%)`,
      }}
    >
      {initials}
    </div>
  );
}

/* ─────────────────────── Order Status Badges ─────────────────────── */
const ORDER_STATUS_MAP = {
  New: { label: 'New Order', sub: 'Waiting confirm', bg: '#ebf2ff', color: '#3766c9' },
  Pending: { label: 'Pending', sub: 'Waiting confirm', bg: '#fdf7e6', color: '#b8901f' },
  Processing: { label: 'Processing', sub: 'Preparing order', bg: '#fef3e7', color: '#d97706' },
  Shipped: { label: 'Shipped', sub: 'On the way', bg: '#f1efff', color: '#5a4bd6' },
  Delivered: { label: 'Delivered', sub: 'Delivered', bg: '#e9faf2', color: '#1f9a68' },
  Cancelled: { label: 'Cancelled', sub: 'Cancelled by admin', bg: '#feecec', color: '#d13f3b' },
};

const PAYMENT_STATUS_MAP = {
  Paid: { label: 'Paid', bg: '#e9faf2', color: '#1f9a68' },
  Pending: { label: 'Pending', bg: '#ebf2ff', color: '#3766c9' },
  Failed: { label: 'Failed', bg: '#feecec', color: '#d13f3b' },
};

const SAMPLE_PRODUCT_THUMBS = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=100&auto=format&fit=crop&q=60',
  'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=100&auto=format&fit=crop&q=60',
];

export default function Orders() {
  const { orders: initialOrders } = getAdminData();
  const [orders, setOrders] = useState(initialOrders);

  /* Filters & search */
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [paymentMethodFilter, setPaymentMethodFilter] = useState('All');
  const [datePreset, setDatePreset] = useState('All');
  const [showDatePicker, setShowDatePicker] = useState(false);

  /* Selection & pagination */
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [actionMenuOrderId, setActionMenuOrderId] = useState(null);

  /* Modal state for Create Order & Edit Status */
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  /* Form state for New Order */
  const [newOrderForm, setNewOrderForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    total: '',
    paymentMethod: 'Instapay',
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
  });

  const pageSize = 8;
  const datePickerRef = useRef(null);

  /* Close menus on outside click */
  useEffect(() => {
    function handleClickOutside(e) {
      if (datePickerRef.current && !datePickerRef.current.contains(e.target)) {
        setShowDatePicker(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /* Metric cards totals */
  const totalOrdersCount = orders.length;
  const pendingPaymentCount = orders.filter((o) => o.paymentStatus === 'Pending').length;
  const processingCount = orders.filter((o) => o.orderStatus === 'Processing').length;
  const shippedCount = orders.filter((o) => o.shippingStatus === 'Shipped' || o.orderStatus === 'Shipped').length;
  const deliveredCount = orders.filter((o) => o.orderStatus === 'Delivered').length;
  const cancelledCount = orders.filter((o) => o.orderStatus === 'Cancelled').length;

  /* Filtered orders */
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(search.toLowerCase()) ||
        (o.customer.phone && o.customer.phone.includes(search));

      const matchStatus =
        statusFilter === 'All' ||
        o.orderStatus === statusFilter ||
        (statusFilter === 'Pending Payment' && o.paymentStatus === 'Pending');

      const matchMethod =
        paymentMethodFilter === 'All' || o.paymentMethod === paymentMethodFilter;

      // Date filtering
      let matchDate = true;
      if (datePreset !== 'All') {
        const orderDate = new Date(o.createdAt);
        const now = new Date();
        if (datePreset === '7d') {
          const sevenDaysAgo = new Date(now.setDate(now.getDate() - 7));
          matchDate = orderDate >= sevenDaysAgo;
        } else if (datePreset === '30d') {
          const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
          matchDate = orderDate >= thirtyDaysAgo;
        }
      }

      return matchSearch && matchStatus && matchMethod && matchDate;
    });
  }, [orders, search, statusFilter, paymentMethodFilter, datePreset]);

  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setPaymentMethodFilter('All');
    setDatePreset('All');
    setCurrentPage(1);
  };

  /* Order status update handler */
  const handleUpdateOrderStatus = (orderId, newOrderStatus, newPaymentStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            orderStatus: newOrderStatus || o.orderStatus,
            paymentStatus: newPaymentStatus || o.paymentStatus,
          };
        }
        return o;
      })
    );
    setActionMenuOrderId(null);
    setEditingOrder(null);
  };

  /* Delete Order handler */
  const handleDeleteOrder = (orderId) => {
    if (window.confirm(`Are you sure you want to delete order ${orderId}?`)) {
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      setActionMenuOrderId(null);
    }
  };

  /* Create Order Submit Handler */
  const handleCreateOrderSubmit = (e) => {
    e.preventDefault();
    if (!newOrderForm.customerName || !newOrderForm.total) return;

    const newId = `#ORD-${1050 + orders.length + 1}`;
    const newOrderObj = {
      id: newId,
      customer: {
        id: `CUS-${Date.now()}`,
        name: newOrderForm.customerName,
        email: newOrderForm.customerEmail || `${newOrderForm.customerName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        phone: newOrderForm.customerPhone || '+20 100 123 4567',
      },
      items: [
        { name: 'AURA Custom Item', quantity: 1, price: Number(newOrderForm.total), size: 'L', color: 'Black' },
      ],
      subtotal: Number(newOrderForm.total),
      shipping: 50,
      total: Number(newOrderForm.total),
      paymentMethod: newOrderForm.paymentMethod,
      paymentStatus: newOrderForm.paymentStatus,
      orderStatus: newOrderForm.orderStatus,
      createdAt: new Date().toISOString(),
      address: { street: '12 Nile St', city: 'Cairo' },
    };

    setOrders([newOrderObj, ...orders]);
    setShowCreateModal(false);
    setNewOrderForm({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      total: '',
      paymentMethod: 'Instapay',
      paymentStatus: 'Paid',
      orderStatus: 'Processing',
    });
  };

  /* Export filtered orders to Excel */
  const handleExportOrders = () => {
    if (filteredOrders.length === 0) return;

    const rows = filteredOrders.map((o) => ({
      'Order ID': o.id,
      'Customer Name': o.customer.name,
      Phone: o.customer.phone || '',
      Email: o.customer.email || '',
      'Items Count': o.items ? o.items.length : '',
      Subtotal: o.subtotal ?? '',
      Shipping: o.shipping ?? '',
      'Total (EGP)': o.total,
      'Payment Method': o.paymentMethod,
      'Payment Status': o.paymentStatus,
      'Order Status': o.orderStatus,
      City: o.address?.city || '',
      Street: o.address?.street || '',
      'Created At': o.createdAt ? new Date(o.createdAt).toLocaleString() : '',
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);

    // Auto width columns (approx)
    const colWidths = Object.keys(rows[0] || {}).map((key) => ({
      wch: Math.max(key.length, ...rows.map((r) => String(r[key] ?? '').length)) + 2,
    }));
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Orders');

    const dateStamp = new Date().toISOString().slice(0, 10);
    const isFiltered =
      statusFilter !== 'All' || paymentMethodFilter !== 'All' || datePreset !== 'All' || search.trim() !== '';
    const filterSuffix = isFiltered ? '-filtered' : '';

    XLSX.writeFile(workbook, `orders-export${filterSuffix}-${dateStamp}.xlsx`);
  };

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>
      {/* ══ 1. Page Header & Action Buttons ══════════════════════════════ */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--admin-text)', letterSpacing: '-0.01em' }}>
            Orders
          </h1>
          <div className="flex items-center gap-1.5 text-xs mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
            <span>Dashboard</span>
            <span>&gt;</span>
            <span style={{ color: 'var(--admin-text)' }}>Orders</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportOrders}
            disabled={filteredOrders.length === 0}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              border: '1px solid var(--admin-border)',
              background: 'var(--admin-bg-secondary)',
              color: 'var(--admin-text)',
            }}
            title="Export currently filtered orders to Excel"
          >
            <Upload size={14} />
            <span>Export ({filteredOrders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-[10px] text-white transition-opacity hover:opacity-90 shadow-sm"
            style={{ background: '#14131b' }}
          >
            <Plus size={15} />
            <span>Create Order</span>
          </button>
        </div>
      </div>

      {/* ══ 2. Metric Cards Grid (6 cards) ══════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        {/* Card 1: Total Orders */}
        <div
          onClick={() => setStatusFilter('All')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'All' ? 'ring-2 ring-indigo-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#ebf2ff', color: '#5b8def' }}>
                <ShoppingBag size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Total Orders</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>
              {totalOrdersCount.toLocaleString()}
            </p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>All time orders</p>
          </div>
          <Sparkline color="#5b8def" />
        </div>

        {/* Card 2: Pending Payment */}
        <div
          onClick={() => setStatusFilter('Pending Payment')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'Pending Payment' ? 'ring-2 ring-emerald-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#e9faf2', color: '#2fbf82' }}>
                <Clock size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Pending Payment</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>{pendingPaymentCount}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Needs verification</p>
          </div>
          <Sparkline color="#2fbf82" />
        </div>

        {/* Card 3: Processing */}
        <div
          onClick={() => setStatusFilter('Processing')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'Processing' ? 'ring-2 ring-amber-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#fef3e7', color: '#f0a45c' }}>
                <Package size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Processing</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>{processingCount}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Being prepared</p>
          </div>
          <Sparkline color="#f0a45c" />
        </div>

        {/* Card 4: Shipped */}
        <div
          onClick={() => setStatusFilter('Shipped')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'Shipped' ? 'ring-2 ring-purple-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#f1efff', color: '#7c6ef2' }}>
                <Truck size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Shipped</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>{shippedCount}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>On the way</p>
          </div>
          <Sparkline color="#7c6ef2" />
        </div>

        {/* Card 5: Delivered */}
        <div
          onClick={() => setStatusFilter('Delivered')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'Delivered' ? 'ring-2 ring-emerald-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#e9faf2', color: '#2fbf82' }}>
                <CheckCircle2 size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Delivered</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>{deliveredCount}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Successfully delivered</p>
          </div>
          <Sparkline color="#2fbf82" />
        </div>

        {/* Card 6: Cancelled */}
        <div
          onClick={() => setStatusFilter('Cancelled')}
          className={`p-4 rounded-[14px] flex items-center justify-between transition-all cursor-pointer ${
            statusFilter === 'Cancelled' ? 'ring-2 ring-rose-500' : 'hover:shadow-sm'
          }`}
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0" style={{ background: '#feecec', color: '#f0605c' }}>
                <XCircle size={14} />
              </div>
              <span className="text-[11px] font-medium" style={{ color: 'var(--admin-text-secondary)' }}>Cancelled</span>
            </div>
            <p className="text-xl font-bold leading-tight" style={{ color: 'var(--admin-text)' }}>{cancelledCount}</p>
            <p className="text-[10px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Cancelled orders</p>
          </div>
          <Sparkline color="#f0605c" />
        </div>
      </div>

      {/* ══ 3. Search & Filter Bar ═════════════════════════════════════ */}
      <div
        className="p-4 rounded-[14px] flex flex-wrap items-center justify-between gap-3"
        style={{
          background: 'var(--admin-bg-secondary)',
          border: '1px solid var(--admin-border)',
          boxShadow: 'var(--admin-shadow-sm)',
        }}
      >
        {/* Search */}
        <div className="relative flex-1 min-w-[240px] max-w-[420px]">
          <input
            type="text"
            placeholder="Search by order ID, customer name, phone..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-3 pr-9 py-2 text-xs rounded-[10px] focus:outline-none transition-shadow"
            style={{
              background: 'var(--admin-bg)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text)',
            }}
          />
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--admin-text-secondary)' }} />
        </div>

        {/* Dropdowns + Filter actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 text-xs rounded-[10px] focus:outline-none cursor-pointer"
            style={{
              background: 'var(--admin-bg)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text)',
            }}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Pending Payment">Pending Payment</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Payment Method Dropdown */}
          <select
            value={paymentMethodFilter}
            onChange={(e) => {
              setPaymentMethodFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 text-xs rounded-[10px] focus:outline-none cursor-pointer"
            style={{
              background: 'var(--admin-bg)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text)',
            }}
          >
            <option value="All">All Payment Methods</option>
            <option value="Instapay">Instapay</option>
            <option value="Vodafone Cash">Vodafone Cash</option>
            <option value="Cash on Delivery">Cash on Delivery</option>
          </select>

          {/* Date range picker pill dropdown */}
          <div className="relative" ref={datePickerRef}>
            <button
              type="button"
              onClick={() => setShowDatePicker((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-2 text-xs rounded-[10px] transition-colors hover:bg-gray-50"
              style={{
                background: 'var(--admin-bg)',
                border: '1px solid var(--admin-border)',
                color: 'var(--admin-text)',
              }}
            >
              <span>
                {datePreset === '7d'
                  ? 'Last 7 Days'
                  : datePreset === '30d'
                  ? 'Last 30 Days'
                  : 'May 1, 2024 - May 31, 2024'}
              </span>
              <CalendarIcon size={13} style={{ color: 'var(--admin-text-secondary)' }} />
            </button>

            {showDatePicker && (
              <div
                className="absolute right-0 top-full mt-1.5 z-50 rounded-[12px] p-2 w-48 shadow-xl"
                style={{
                  background: 'var(--admin-bg-secondary)',
                  border: '1px solid var(--admin-border)',
                }}
              >
                <div className="text-[11px] font-semibold px-3 py-1 text-gray-400">Filter Date Range</div>
                {[
                  { label: 'All Time (May 2024)', value: 'All' },
                  { label: 'Last 7 Days', value: '7d' },
                  { label: 'Last 30 Days', value: '30d' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setDatePreset(opt.value);
                      setShowDatePicker(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs rounded-[6px] hover:bg-gray-100 flex items-center justify-between"
                    style={{ color: 'var(--admin-text)' }}
                  >
                    <span>{opt.label}</span>
                    {datePreset === opt.value && <Check size={13} className="text-indigo-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter button */}
          <button
            type="button"
            onClick={() => setCurrentPage(1)}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50"
            style={{
              background: 'var(--admin-bg)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text)',
            }}
          >
            <Filter size={13} />
            <span>Filter</span>
          </button>

          {/* Reset button */}
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-[10px] transition-colors hover:bg-gray-50"
            style={{
              background: 'var(--admin-bg)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text-secondary)',
            }}
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ══ 4. Orders Table Container ══════════════════════════════════ */}
      <div
        className="rounded-[14px] flex flex-col overflow-hidden"
        style={{
          background: 'var(--admin-bg-secondary)',
          border: '1px solid var(--admin-border)',
          boxShadow: 'var(--admin-shadow-sm)',
        }}
      >
        <div className="overflow-x-auto w-full">
          <table className="w-full text-sm min-w-[950px]" style={{ fontFamily: 'var(--admin-font)' }}>
            <thead>
              <tr
                className="text-left text-[11px] uppercase tracking-wider"
                style={{
                  color: 'var(--admin-text-secondary)',
                  borderBottom: '1px solid var(--admin-border)',
                }}
              >
                <th className="py-3 px-4 font-semibold">Order ID</th>
                <th className="py-3 px-4 font-semibold">Customer</th>
                <th className="py-3 px-4 font-semibold">Items</th>
                <th className="py-3 px-4 font-semibold">Total</th>
                <th className="py-3 px-4 font-semibold">Payment Method</th>
                <th className="py-3 px-4 font-semibold">Payment Status</th>
                <th className="py-3 px-4 font-semibold">Order Status</th>
                <th className="py-3 px-4 font-semibold">Date</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((o, idx) => {
                const orderSt = ORDER_STATUS_MAP[o.orderStatus] || ORDER_STATUS_MAP.Processing;
                const paySt = PAYMENT_STATUS_MAP[o.paymentStatus] || PAYMENT_STATUS_MAP.Paid;
                const itemsCount = o.items ? o.items.length : 2;
                const isMenuOpen = actionMenuOrderId === o.id;

                return (
                  <tr
                    key={o.id}
                    className="hover:bg-gray-50 transition-colors relative"
                    style={{ borderTop: '1px solid var(--admin-border)' }}
                  >
                    {/* Order ID */}
                    <td className="py-3 px-4 font-bold text-xs" style={{ color: 'var(--admin-text)' }}>
                      {o.id}
                    </td>

                    {/* Customer */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={o.customer.name} size={30} />
                        <div className="leading-tight">
                          <p className="text-xs font-bold" style={{ color: 'var(--admin-text)' }}>
                            {o.customer.name}
                          </p>
                          <p className="text-[11px] mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
                            {o.customer.phone || `+20 10${10000000 + idx * 1234}`}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Items stack thumbnails */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center -space-x-1.5 overflow-hidden">
                          {[0, 1, 2].slice(0, Math.min(3, itemsCount)).map((imgIdx, i) => (
                            <img
                              key={i}
                              src={SAMPLE_PRODUCT_THUMBS[(idx + i) % SAMPLE_PRODUCT_THUMBS.length]}
                              alt="thumb"
                              className="w-7 h-7 rounded-[6px] object-cover border border-white shrink-0 shadow-2xs"
                            />
                          ))}
                        </div>
                        {itemsCount > 3 && (
                          <span
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[4px]"
                            style={{ background: 'var(--admin-bg)', color: 'var(--admin-text-secondary)', border: '1px solid var(--admin-border)' }}
                          >
                            +{itemsCount - 3}
                          </span>
                        )}
                        <span className="text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                          {itemsCount} items
                        </span>
                      </div>
                    </td>

                    {/* Total */}
                    <td className="py-3 px-4 text-xs font-bold" style={{ color: 'var(--admin-text)' }}>
                      EGP {o.total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>

                    {/* Payment Method */}
                    <td className="py-3 px-4">
                      <div className="flex flex-col items-start leading-tight">
                        <span className="text-xs font-medium" style={{ color: 'var(--admin-text)' }}>
                          {o.paymentMethod}
                        </span>
                        {o.paymentMethod === 'Instapay' ? (
                          <span className="text-[9px] font-bold tracking-wider text-purple-700 uppercase">INSTAPAY</span>
                        ) : (
                          <span className="text-[10px]" style={{ color: 'var(--admin-text-secondary)' }}>Cash on Delivery</span>
                        )}
                      </div>
                    </td>

                    {/* Payment Status */}
                    <td className="py-3 px-4">
                      <span
                        className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full cursor-pointer hover:opacity-80"
                        style={{ background: paySt.bg, color: paySt.color }}
                        onClick={() => setEditingOrder(o)}
                        title="Click to change status"
                      >
                        {paySt.label}
                      </span>
                    </td>

                    {/* Order Status */}
                    <td className="py-3 px-4">
                      <div
                        className="flex flex-col items-start leading-tight cursor-pointer hover:opacity-80"
                        onClick={() => setEditingOrder(o)}
                        title="Click to edit order status"
                      >
                        <span
                          className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-0.5"
                          style={{ background: orderSt.bg, color: orderSt.color }}
                        >
                          {orderSt.label}
                        </span>
                        <span className="text-[10px] pl-1" style={{ color: 'var(--admin-text-secondary)' }}>
                          {orderSt.sub}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 leading-tight text-xs">
                      <p className="font-semibold" style={{ color: 'var(--admin-text)' }}>May 31, 2024</p>
                      <p className="text-[10px]" style={{ color: 'var(--admin-text-secondary)' }}>10:30 AM</p>
                    </td>

                    {/* Actions: View (Eye) + Menu (Three dots) */}
                    <td className="py-3 px-4 text-right relative">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(o)}
                          className="p-1.5 rounded-[6px] hover:bg-gray-100 transition-colors"
                          style={{ color: 'var(--admin-text-secondary)' }}
                          title="View Details"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setActionMenuOrderId(isMenuOpen ? null : o.id)}
                          className="p-1.5 rounded-[6px] hover:bg-gray-100 transition-colors"
                          style={{ color: isMenuOpen ? 'var(--admin-text)' : 'var(--admin-text-secondary)' }}
                          title="Edit Actions"
                        >
                          <MoreVertical size={15} />
                        </button>
                      </div>

                      {/* Three-dots Edit Dropdown Menu */}
                      {isMenuOpen && (
                        <div
                          className="absolute right-4 top-10 z-50 rounded-[12px] shadow-xl p-2 w-48 text-left text-xs"
                          style={{
                            background: 'var(--admin-bg-secondary)',
                            border: '1px solid var(--admin-border)',
                          }}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 py-1">
                            Change Order Status
                          </div>
                          {['New', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
                            <button
                              key={st}
                              onClick={() => handleUpdateOrderStatus(o.id, st, null)}
                              className="w-full text-left px-2.5 py-1.5 rounded-[6px] hover:bg-gray-100 flex items-center justify-between"
                              style={{ color: o.orderStatus === st ? 'var(--admin-blue)' : 'var(--admin-text)' }}
                            >
                              <span>{st}</span>
                              {o.orderStatus === st && <Check size={12} />}
                            </button>
                          ))}

                          <div className="border-t my-1" style={{ borderColor: 'var(--admin-border)' }} />
                          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 py-1">
                            Payment Status
                          </div>
                          {['Paid', 'Pending', 'Failed'].map((pst) => (
                            <button
                              key={pst}
                              onClick={() => handleUpdateOrderStatus(o.id, null, pst)}
                              className="w-full text-left px-2.5 py-1.5 rounded-[6px] hover:bg-gray-100 flex items-center justify-between"
                              style={{ color: o.paymentStatus === pst ? 'var(--admin-green)' : 'var(--admin-text)' }}
                            >
                              <span>{pst}</span>
                              {o.paymentStatus === pst && <Check size={12} />}
                            </button>
                          ))}

                          <div className="border-t my-1" style={{ borderColor: 'var(--admin-border)' }} />
                          <button
                            onClick={() => handleDeleteOrder(o.id)}
                            className="w-full text-left px-2.5 py-1.5 rounded-[6px] hover:bg-rose-50 text-rose-600 flex items-center gap-1.5 font-medium"
                          >
                            <Trash2 size={12} />
                            <span>Delete Order</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}

              {paginatedOrders.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                    No orders found matching the filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ══ 5. Table Footer / Pagination ══════════════════════════════ */}
        <div
          className="p-4 flex items-center justify-between text-xs flex-wrap gap-3"
          style={{ borderTop: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
        >
          <div>
            Showing <span className="font-semibold" style={{ color: 'var(--admin-text)' }}>1 to {paginatedOrders.length}</span> of{' '}
            <span className="font-semibold" style={{ color: 'var(--admin-text)' }}>{filteredOrders.length}</span> orders
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
              style={{ border: '1px solid var(--admin-border)' }}
            >
              <ChevronLeft size={14} />
            </button>

            {[1, 2, 3, '...', totalPages].map((p, i) => (
              <button
                key={i}
                onClick={() => typeof p === 'number' && setCurrentPage(p)}
                className="w-7 h-7 rounded-[8px] flex items-center justify-center text-xs font-semibold transition-colors"
                style={{
                  background: currentPage === p || (p === 1 && currentPage === 1) ? '#14131b' : 'transparent',
                  color: currentPage === p || (p === 1 && currentPage === 1) ? '#ffffff' : 'var(--admin-text)',
                  border: currentPage === p ? 'none' : '1px solid var(--admin-border)',
                }}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition-colors"
              style={{ border: '1px solid var(--admin-border)' }}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ══ 6. Modal: Create Order Form ══════════════════════════════════ */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-lg rounded-[16px] p-6 shadow-2xl flex flex-col gap-4"
            style={{
              background: 'var(--admin-bg-secondary)',
              border: '1px solid var(--admin-border)',
              fontFamily: 'var(--admin-font)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-base font-bold" style={{ color: 'var(--admin-text)' }}>
                Create New Order
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1.5 rounded-full hover:bg-gray-100">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateOrderSubmit} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                  Customer Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mahmoud Hassan"
                  required
                  value={newOrderForm.customerName}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, customerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+20 101 234 5678"
                    value={newOrderForm.customerPhone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customerPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Total Amount (EGP) *
                  </label>
                  <input
                    type="number"
                    placeholder="1250"
                    required
                    value={newOrderForm.total}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, total: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Payment Method
                  </label>
                  <select
                    value={newOrderForm.paymentMethod}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, paymentMethod: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  >
                    <option value="Instapay">Instapay</option>
                    <option value="Vodafone Cash">Vodafone Cash</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Payment Status
                  </label>
                  <select
                    value={newOrderForm.paymentStatus}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, paymentStatus: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Order Status
                  </label>
                  <select
                    value={newOrderForm.orderStatus}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, orderStatus: e.target.value })}
                    className="w-full px-2.5 py-2 rounded-[8px] focus:outline-none"
                    style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                  >
                    <option value="New">New</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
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
                <button type="submit" className="px-4 py-2 rounded-[8px] font-medium text-white" style={{ background: '#14131b' }}>
                  Save Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══ 7. Modal: Quick Status Edit ══════════════════════════════════ */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-sm rounded-[16px] p-5 shadow-xl flex flex-col gap-4"
            style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', fontFamily: 'var(--admin-font)' }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-sm font-bold">Edit Status: {editingOrder.id}</h3>
              <button onClick={() => setEditingOrder(null)} className="p-1 rounded-full hover:bg-gray-100">
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>
                  Order Status
                </label>
                <select
                  defaultValue={editingOrder.orderStatus}
                  id="edit-order-status-select"
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  <option value="New">New</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text-secondary)' }}>
                  Payment Status
                </label>
                <select
                  defaultValue={editingOrder.paymentStatus}
                  id="edit-payment-status-select"
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                  style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-text)' }}
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 mt-3 pt-3 border-t" style={{ borderColor: 'var(--admin-border)' }}>
                <button
                  onClick={() => setEditingOrder(null)}
                  className="px-3 py-1.5 rounded-[8px]"
                  style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const ost = document.getElementById('edit-order-status-select').value;
                    const pst = document.getElementById('edit-payment-status-select').value;
                    handleUpdateOrderStatus(editingOrder.id, ost, pst);
                  }}
                  className="px-4 py-1.5 rounded-[8px] font-semibold text-white"
                  style={{ background: 'var(--admin-blue)' }}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ Order Detail Drawer / Modal ══════════════════════════════════ */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[16px] shadow-2xl flex flex-col"
            style={{
              background: 'var(--admin-bg-secondary)',
              color: 'var(--admin-text)',
              border: '1px solid var(--admin-border)',
              fontFamily: 'var(--admin-font)',
            }}
          >
            {/* Header */}
            <div
              className="p-5 border-b flex items-center justify-between sticky top-0 z-10"
              style={{ background: 'var(--admin-bg-secondary)', borderColor: 'var(--admin-border)' }}
            >
              <div>
                <h3 className="text-base font-bold">Order Details: {selectedOrder.id}</h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
                  Placed on May 31, 2024 at 10:30 AM
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                style={{ color: 'var(--admin-text-secondary)' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-5 text-xs">
              {/* Customer & Shipping info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-[12px] flex gap-3" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                  <User size={18} style={{ color: 'var(--admin-blue)' }} />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Customer</h4>
                    <p className="font-medium">{selectedOrder.customer.name}</p>
                    <p style={{ color: 'var(--admin-text-secondary)' }}>{selectedOrder.customer.email}</p>
                    <p style={{ color: 'var(--admin-text-secondary)' }}>{selectedOrder.customer.phone || '+20 101 234 5678'}</p>
                  </div>
                </div>

                <div className="p-4 rounded-[12px] flex gap-3" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                  <MapPin size={18} style={{ color: 'var(--admin-blue)' }} />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Shipping Address</h4>
                    <p className="font-medium">{selectedOrder.address?.street || '15 El-Tahrir St'}</p>
                    <p style={{ color: 'var(--admin-text-secondary)' }}>{selectedOrder.address?.city || 'Cairo, Egypt'}</p>
                  </div>
                </div>
              </div>

              {/* Order Status & Payment Status */}
              <div className="p-4 rounded-[12px] flex items-center justify-between" style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                <div>
                  <span className="block text-[11px] mb-1" style={{ color: 'var(--admin-text-secondary)' }}>
                    Payment Status
                  </span>
                  <span
                    className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      background: PAYMENT_STATUS_MAP[selectedOrder.paymentStatus]?.bg || '#e9faf2',
                      color: PAYMENT_STATUS_MAP[selectedOrder.paymentStatus]?.color || '#1f9a68',
                    }}
                  >
                    {selectedOrder.paymentStatus} ({selectedOrder.paymentMethod})
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] mb-1 text-right" style={{ color: 'var(--admin-text-secondary)' }}>
                    Order Status
                  </span>
                  <span
                    className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                    style={{
                      background: ORDER_STATUS_MAP[selectedOrder.orderStatus]?.bg || '#fef3e7',
                      color: ORDER_STATUS_MAP[selectedOrder.orderStatus]?.color || '#d97706',
                    }}
                  >
                    {selectedOrder.orderStatus}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div>
                <h4 className="font-semibold text-sm mb-2">Items Summary</h4>
                <div className="rounded-[12px] overflow-hidden border" style={{ borderColor: 'var(--admin-border)' }}>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b" style={{ background: 'var(--admin-bg)', borderColor: 'var(--admin-border)' }}>
                        <th className="text-left p-3 font-semibold">Product</th>
                        <th className="text-center p-3 font-semibold">Qty</th>
                        <th className="text-right p-3 font-semibold">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(selectedOrder.items || []).map((item, i) => (
                        <tr key={i} className="border-b last:border-b-0" style={{ borderColor: 'var(--admin-border)' }}>
                          <td className="p-3">
                            <p className="font-semibold">{item.name}</p>
                            <p style={{ color: 'var(--admin-text-secondary)' }}>
                              Size: {item.size} | Color: {item.color}
                            </p>
                          </td>
                          <td className="p-3 text-center font-medium">{item.quantity}</td>
                          <td className="p-3 text-right font-semibold">EGP {item.price.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="p-4 flex flex-col gap-1.5 border-t" style={{ background: 'var(--admin-bg)', borderColor: 'var(--admin-border)' }}>
                    <div className="flex justify-between" style={{ color: 'var(--admin-text-secondary)' }}>
                      <span>Subtotal</span>
                      <span>EGP {(selectedOrder.subtotal || selectedOrder.total).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between" style={{ color: 'var(--admin-text-secondary)' }}>
                      <span>Shipping Fee</span>
                      <span>EGP {selectedOrder.shipping || 50}</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm pt-2 border-t mt-1" style={{ borderColor: 'var(--admin-border)', color: 'var(--admin-text)' }}>
                      <span>Total Amount</span>
                      <span>EGP {selectedOrder.total.toLocaleString()}</span>
                    </div>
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