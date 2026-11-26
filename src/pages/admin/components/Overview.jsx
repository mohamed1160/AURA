import { useMemo, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {
  ShoppingBag, TrendingUp, ShoppingCart, Users,
  Box, FileText, Calendar, ChevronDown, ArrowUpRight,
  ChevronLeft, ChevronRight, Check,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   DATA SETS — one per period key
   ═══════════════════════════════════════════════════════════ */
const PERIODS = [
  { key: '7d',  label: 'Last 7 Days' },
  { key: '14d', label: 'Last 14 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: '90d', label: 'Last 3 Months' },
];

const STATUS_STYLES = {
  'Pending Payment': { bg: 'var(--admin-yellow-bg)', color: '#a07910' },
  Pending:           { bg: 'var(--admin-yellow-bg)', color: '#a07910' },
  Processing:        { bg: 'var(--admin-blue-bg)',   color: '#2e5fb8' },
  Shipped:           { bg: 'var(--admin-purple-bg)', color: '#5340c4' },
  Delivered:         { bg: 'var(--admin-green-bg)',  color: '#1a8a5a' },
  Cancelled:         { bg: 'var(--admin-red-bg)',    color: '#c23330' },
};

const STATS = [
  { label: 'Total Sales',      value: 'EGP 125,430', change: '+18.4%', note: 'vs last 30 days', icon: ShoppingBag,  color: 'purple', positive: true  },
  { label: 'Total Profit',     value: 'EGP 56,320',  change: '+22.7%', note: 'vs last 30 days', icon: TrendingUp,   color: 'green',  positive: true  },
  { label: 'Total Orders',     value: '1,248',        change: '+15.3%', note: 'vs last 30 days', icon: ShoppingCart, color: 'orange', positive: true  },
  { label: 'Total Customers',  value: '892',          change: '+12.1%', note: 'vs last 30 days', icon: Users,        color: 'blue',   positive: true  },
  { label: 'Total Products',   value: '230',          change: null,     note: 'Active products',  icon: Box,          color: 'red',    positive: null  },
  { label: 'Pending Payments', value: '32',           change: null,     note: 'Needs attention',  icon: FileText,     color: 'yellow', positive: null  },
];

/* ═══════════════════════════════════════════════════════════
   MINI CALENDAR PICKER
   ═══════════════════════════════════════════════════════════ */
const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay(); // 0=Sun
}

function CalendarPicker({ onSelect, onClose }) {
  const today = new Date();
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [start, setStart] = useState(null);
  const [end,   setEnd]   = useState(null);
  const [hovering, setHovering]  = useState(null);

  const daysInMonth  = getDaysInMonth(viewYear, viewMonth);
  const firstDayOfMonth = getFirstDayOfMonth(viewYear, viewMonth);

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  }

  function clickDay(day) {
    const d = new Date(viewYear, viewMonth, day);
    if (!start || (start && end)) {
      setStart(d); setEnd(null);
    } else {
      if (d < start) { setEnd(start); setStart(d); }
      else setEnd(d);
    }
  }

  function isInRange(day) {
    const d = new Date(viewYear, viewMonth, day);
    const s = start;
    const e = end || hovering;
    if (!s || !e) return false;
    const lo = s < e ? s : e;
    const hi = s < e ? e : s;
    return d > lo && d < hi;
  }
  function isStart(day) {
    if (!start) return false;
    const d = new Date(viewYear, viewMonth, day);
    return d.toDateString() === start.toDateString();
  }
  function isEnd(day) {
    if (!end) return false;
    const d = new Date(viewYear, viewMonth, day);
    return d.toDateString() === end.toDateString();
  }

  function fmt(d) {
    if (!d) return '—';
    return `${MONTH_NAMES[d.getMonth()].slice(0,3)} ${d.getDate()}, ${d.getFullYear()}`;
  }

  function apply() {
    if (start && end) {
      onSelect({ start, end, label: `${fmt(start)} – ${fmt(end)}` });
      onClose();
    }
  }

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div
      className="absolute right-0 top-full mt-2 z-50 rounded-[16px] shadow-xl p-5 w-[300px]"
      style={{
        background: 'var(--admin-bg-secondary)',
        border: '1px solid var(--admin-border)',
        fontFamily: 'var(--admin-font)',
      }}
    >
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          style={{ color: 'var(--admin-text-secondary)' }}
        >
          <ChevronLeft size={15} />
        </button>
        <span className="text-sm font-semibold" style={{ color: 'var(--admin-text)' }}>
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          style={{ color: 'var(--admin-text-secondary)' }}
        >
          <ChevronRight size={15} />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div className="grid grid-cols-7 mb-1">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div
            key={d}
            className="text-center text-[11px] font-medium pb-2"
            style={{ color: 'var(--admin-text-secondary)' }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const inRange = isInRange(day);
          const sel = isStart(day) || isEnd(day);
          return (
            <button
              key={day}
              onClick={() => clickDay(day)}
              onMouseEnter={() => setHovering(new Date(viewYear, viewMonth, day))}
              onMouseLeave={() => setHovering(null)}
              className="h-8 w-full rounded-full text-[13px] transition-all flex items-center justify-center"
              style={{
                background: sel
                  ? 'var(--admin-blue)'
                  : inRange
                  ? 'var(--admin-blue-bg)'
                  : 'transparent',
                color: sel
                  ? '#fff'
                  : inRange
                  ? 'var(--admin-blue)'
                  : 'var(--admin-text)',
                fontWeight: sel ? 600 : 400,
              }}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Selected range display */}
      <div
        className="mt-4 rounded-[10px] px-3 py-2 text-[12px] flex items-center justify-between"
        style={{ background: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}
      >
        <span style={{ color: 'var(--admin-text-secondary)' }}>Range:</span>
        <span style={{ color: 'var(--admin-text)', fontWeight: 500 }}>
          {start ? `${fmt(start)} – ${end ? fmt(end) : '...'}` : 'Select start date'}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={onClose}
          className="flex-1 py-2 text-sm rounded-[8px] transition-colors hover:bg-gray-100"
          style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
        >
          Cancel
        </button>
        <button
          onClick={apply}
          disabled={!start || !end}
          className="flex-1 py-2 text-sm font-medium rounded-[8px] transition-opacity"
          style={{
            background: start && end ? 'var(--admin-blue)' : 'var(--admin-border)',
            color: start && end ? '#fff' : 'var(--admin-text-secondary)',
            cursor: start && end ? 'pointer' : 'not-allowed',
          }}
        >
          Apply
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PERIOD DROPDOWN
   ═══════════════════════════════════════════════════════════ */
function PeriodDropdown({ periods, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handle(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const current = periods.find(p => p.key === selected);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[8px] transition-colors hover:bg-gray-100"
        style={{
          border: '1px solid var(--admin-border)',
          color: 'var(--admin-text-secondary)',
          fontFamily: 'var(--admin-font)',
        }}
      >
        {current?.label}
        <ChevronDown size={13} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1.5 z-50 rounded-[12px] shadow-lg overflow-hidden py-1 min-w-[150px]"
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            fontFamily: 'var(--admin-font)',
          }}
        >
          {periods.map(p => (
            <button
              key={p.key}
              type="button"
              onClick={() => { onChange(p.key); setOpen(false); }}
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs transition-colors hover:bg-gray-50 text-left"
              style={{ color: p.key === selected ? 'var(--admin-blue)' : 'var(--admin-text)' }}
            >
              {p.label}
              {p.key === selected && <Check size={13} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SHARED SUB-COMPONENTS
   ═══════════════════════════════════════════════════════════ */
function Avatar({ name = 'U', size = 32 }) {
  const safeName = name || 'U';
  const initials = safeName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const hue = (safeName.charCodeAt(0) * 47) % 360;
  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold shrink-0 select-none"
      style={{
        width: size, height: size, fontSize: size * 0.38,
        background: `hsl(${hue} 60% 92%)`,
        color: `hsl(${hue} 55% 38%)`,
      }}
    >
      {initials}
    </div>
  );
}

function Panel({ title, action, children, className = '' }) {
  return (
    <div
      className={`rounded-[14px] p-5 ${className}`}
      style={{
        background: 'var(--admin-bg-secondary)',
        border: '1px solid var(--admin-border)',
        boxShadow: 'var(--admin-shadow-sm)',
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--admin-text)' }}>{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

function StatCard({ label, value, change, note, icon: Icon, color, positive }) {
  return (
    <div
      className="p-4 rounded-[14px] flex flex-col gap-3 transition-shadow hover:shadow-md"
      style={{
        background: 'var(--admin-bg-secondary)',
        border: '1px solid var(--admin-border)',
        boxShadow: 'var(--admin-shadow-sm)',
      }}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
          style={{ background: `var(--admin-${color}-bg)`, color: `var(--admin-${color})` }}
        >
          <Icon size={17} strokeWidth={1.8} />
        </div>
        {change && (
          <span className="flex items-center gap-0.5 text-[11px] font-semibold"
            style={{ color: positive ? 'var(--admin-green)' : 'var(--admin-red)' }}>
            <ArrowUpRight size={12} />{change}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] mb-1" style={{ color: 'var(--admin-text-secondary)' }}>{label}</p>
        <p className="text-lg font-semibold leading-tight" style={{ color: 'var(--admin-text)' }}>{value}</p>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>{note}</p>
      </div>
    </div>
  );
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2 rounded-[10px] text-xs shadow-lg"
      style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', fontFamily: 'var(--admin-font)' }}
    >
      <p className="font-semibold mb-1.5" style={{ color: 'var(--admin-text)' }}>{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} className="flex items-center gap-1.5 mb-0.5" style={{ color: p.color }}>
          <span className="inline-block w-2 h-2 rounded-full" style={{ background: p.color }} />
          {p.name}:{' '}
          <span style={{ color: 'var(--admin-text)' }}>
            {p.dataKey === 'sales' ? `EGP ${p.value.toLocaleString()}` : p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

import { getAdminData, getRealSalesChartData, getRealOrderStatusBreakdown } from '../../../services/adminMockData';

/* ═══════════════════════════════════════════════════════════
   MAIN OVERVIEW PAGE
   ═══════════════════════════════════════════════════════════ */
export default function Overview() {
  const navigate = useNavigate();
  const adminData = getAdminData();
  const { stats } = adminData;

  const dynamicStats = [
    { label: 'Total Sales',      value: `EGP ${stats.totalSales.toLocaleString()}`, change: stats.totalSales > 0 ? '+18.4%' : null, note: 'Real-time sales', icon: ShoppingBag,  color: 'purple', positive: true },
    { label: 'Total Profit',     value: `EGP ${stats.totalProfit.toLocaleString()}`,  change: stats.totalProfit > 0 ? '+22.7%' : null, note: 'Net estimated margin', icon: TrendingUp,   color: 'green',  positive: true },
    { label: 'Total Orders',     value: `${stats.ordersCount.toLocaleString()}`,        change: stats.ordersCount > 0 ? '+15.3%' : null, note: 'Real orders count', icon: ShoppingCart, color: 'orange', positive: true },
    { label: 'Total Customers',  value: `${stats.customersCount.toLocaleString()}`,      change: stats.customersCount > 0 ? '+12.1%' : null, note: 'Registered accounts', icon: Users,        color: 'blue',   positive: true },
    { label: 'Total Products',   value: `${stats.productsCount}`,                        change: null,     note: 'Catalog items',      icon: Box,          color: 'red',    positive: null },
    { label: 'Pending Payments', value: `${stats.pendingReview}`,                       change: null,     note: 'Requires confirmation', icon: FileText,   color: 'yellow', positive: null },
  ];

  /* ── State ── */
  const [period, setPeriod]     = useState('7d');
  const [calOpen, setCalOpen]   = useState(false);
  const [dateRange, setDateRange] = useState({ label: 'May 1 – May 31, 2024' });
  const calRef = useRef(null);

  const salesData       = useMemo(() => getRealSalesChartData(period), [period]);
  const orderStatusData = useMemo(() => getRealOrderStatusBreakdown(), []);
  const totalOrders     = useMemo(() => orderStatusData.reduce((s, o) => s + o.value, 0), [orderStatusData]);

  const realTopProducts = useMemo(() => {
    const productMap = {};
    const orders = adminData.orders || [];
    orders.forEach((o) => {
      (o.items || []).forEach((item) => {
        const name = item.name || 'Product';
        if (!productMap[name]) {
          productMap[name] = { name, sold: 0, revenue: 0 };
        }
        productMap[name].sold += item.quantity || 1;
        productMap[name].revenue += (item.price || 0) * (item.quantity || 1);
      });
    });
    return Object.values(productMap)
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5)
      .map((p) => ({
        ...p,
        revenue: `EGP ${p.revenue.toLocaleString()}`,
      }));
  }, [adminData.orders]);

  const realRecentOrders = useMemo(() => {
    const orders = adminData.orders || [];
    return orders.slice(0, 5).map((o) => {
      const custName = o.customer?.fullName || o.customer?.name || (o.shipping ? o.shipping.fullName : 'Guest Customer');
      return {
        id: o.id ? `#${o.id}` : '#1001',
        customerName: custName,
        date: o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent',
        amount: `EGP ${(o.total || 0).toLocaleString()}`,
        status: o.orderStatus || o.paymentStatus || 'Processing',
      };
    });
  }, [adminData.orders]);

  const realNewCustomers = useMemo(() => {
    const customers = adminData.customers || [];
    return customers.slice(0, 5).map((c) => ({
      name: c.name || `${c.firstName || ''} ${c.lastName || ''}`.trim() || 'New User',
      date: c.createdAt ? new Date(c.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Today',
      orders: c.ordersCount || 0,
    }));
  }, [adminData.customers]);

  /* close calendar on outside click */
  useEffect(() => {
    function handle(e) { if (calRef.current && !calRef.current.contains(e.target)) setCalOpen(false); }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>

      {/* ══ Header ══════════════════════════════════════ */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold" style={{ color: 'var(--admin-text)', letterSpacing: '-0.01em' }}>
            Welcome back, Admin 👋
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
            Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>

        {/* ── Date Range Picker ── */}
        <div className="relative shrink-0" ref={calRef}>
          <button
            type="button"
            onClick={() => setCalOpen(o => !o)}
            className="flex items-center gap-2 px-3.5 py-2 text-sm rounded-[10px] transition-colors hover:bg-gray-100"
            style={{
              border: `1px solid ${calOpen ? 'var(--admin-blue)' : 'var(--admin-border)'}`,
              color: 'var(--admin-text)',
              fontFamily: 'var(--admin-font)',
              boxShadow: calOpen ? '0 0 0 3px var(--admin-blue-bg)' : 'none',
            }}
          >
            <Calendar size={15} style={{ color: 'var(--admin-blue)' }} />
            <span className="hidden sm:inline">{dateRange.label}</span>
            <span className="sm:hidden">Date Range</span>
            <ChevronDown size={14} style={{ color: 'var(--admin-text-secondary)', transform: calOpen ? 'rotate(180deg)' : 'none', transition: 'transform .15s' }} />
          </button>

          {calOpen && (
            <CalendarPicker
              onSelect={(r) => setDateRange(r)}
              onClose={() => setCalOpen(false)}
            />
          )}
        </div>
      </div>

      {/* ══ Stat Cards ══════════════════════════════════ */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3">
        {dynamicStats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* ══ Sales Chart  +  Top Selling Products ════════ */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-5">

        {/* Sales chart */}
        <Panel
          title="Sales Overview"
          action={
            <PeriodDropdown
              periods={PERIODS}
              selected={period}
              onChange={setPeriod}
            />
          }
        >
          <div className="flex items-center gap-5 text-xs mb-3" style={{ color: 'var(--admin-text-secondary)' }}>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--admin-blue)' }} /> Sales
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--admin-green)' }} /> Orders
            </span>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={salesData} margin={{ top: 5, right: 5, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--admin-border)" />
              <XAxis
                dataKey="day" axisLine={false} tickLine={false} dy={6}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
                interval="preserveStartEnd"
              />
              <YAxis
                yAxisId="sales" axisLine={false} tickLine={false} width={68}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
                tickFormatter={v => `EGP ${(v / 1000).toFixed(0)}K`}
              />
              <YAxis
                yAxisId="orders" orientation="right" axisLine={false} tickLine={false} width={28}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
              />
              <Tooltip content={<ChartTooltip />} />
              <Line yAxisId="sales" type="monotone" dataKey="sales" name="Sales"
                stroke="var(--admin-blue)" strokeWidth={2.5}
                dot={{ r: 3.5, fill: 'var(--admin-blue)', strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
              <Line yAxisId="orders" type="monotone" dataKey="orders" name="Orders"
                stroke="var(--admin-green)" strokeWidth={2.5}
                dot={{ r: 3.5, fill: 'var(--admin-green)', strokeWidth: 0 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        {/* Top Selling Products */}
        <Panel
          title="Top Selling Products"
          action={
            <button
              type="button"
              onClick={() => navigate('/admin/products')}
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--admin-blue)' }}
            >
              View all
            </button>
          }
        >
          <div
            className="flex items-center justify-between text-[11px] pb-2 mb-1"
            style={{ color: 'var(--admin-text-secondary)', borderBottom: '1px solid var(--admin-border)' }}
          >
            <span>Product</span>
            <div className="flex gap-5">
              <span className="w-8 text-right">Sold</span>
              <span className="w-20 text-right">Revenue</span>
            </div>
          </div>
          <div className="flex flex-col">
            {realTopProducts.length === 0 ? (
              <p className="py-8 text-center text-xs text-gray-400">No top products yet. Sales data will appear here once orders are placed!</p>
            ) : (
              realTopProducts.map((p, i) => (
                <div
                  key={p.name + i}
                  className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-[8px] px-1 -mx-1 transition-colors"
                  style={{ borderTop: i > 0 ? '1px solid var(--admin-border)' : 'none' }}
                  onClick={() => navigate('/admin/products')}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar name={p.name} size={30} />
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--admin-text)', maxWidth: 130 }}>
                      {p.name}
                    </p>
                  </div>
                  <div className="flex gap-5 shrink-0">
                    <span className="w-8 text-right text-sm" style={{ color: 'var(--admin-text-secondary)' }}>{p.sold}</span>
                    <span className="w-20 text-right text-sm font-medium" style={{ color: 'var(--admin-text)' }}>{p.revenue}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>

      {/* ══ Recent Orders + New Customers + Orders Status ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1.15fr_1.15fr_0.9fr] gap-5">

        {/* Recent Orders */}
        <Panel
          title="Recent Orders"
          action={
            <button
              type="button"
              onClick={() => navigate('/admin/orders')}
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--admin-blue)' }}
            >
              View all
            </button>
          }
        >
          <div className="overflow-x-auto -mx-1 px-1">
            <table className="w-full text-sm min-w-[400px]" style={{ fontFamily: 'var(--admin-font)' }}>
              <thead>
                <tr className="text-left text-[11px]"
                  style={{ color: 'var(--admin-text-secondary)', borderBottom: '1px solid var(--admin-border)' }}>
                  <th className="font-medium pb-3 pr-4">Order ID</th>
                  <th className="font-medium pb-3 pr-4">Customer</th>
                  <th className="font-medium pb-3 pr-4">Amount</th>
                  <th className="font-medium pb-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {realRecentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-xs text-gray-400 font-medium">
                      No orders placed yet.
                    </td>
                  </tr>
                ) : (
                  realRecentOrders.map(o => {
                    const st = STATUS_STYLES[o.status] || STATUS_STYLES['Processing'];
                    return (
                      <tr
                        key={o.id}
                        className="hover:bg-gray-50 cursor-pointer transition-colors"
                        style={{ borderTop: '1px solid var(--admin-border)' }}
                        onClick={() => navigate('/admin/orders')}
                      >
                        <td className="py-3 pr-4 font-medium text-[13px]" style={{ color: 'var(--admin-text)' }}>{o.id}</td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <Avatar name={o.customerName} size={24} />
                            <span className="text-[13px] whitespace-nowrap" style={{ color: 'var(--admin-text)' }}>{o.customerName}</span>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-[13px]" style={{ color: 'var(--admin-text)' }}>{o.amount}</td>
                        <td className="py-3">
                          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap"
                            style={{ background: st.bg, color: st.color }}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* New Customers */}
        <Panel
          title="New Customers"
          action={
            <button
              type="button"
              onClick={() => navigate('/admin/customers')}
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--admin-blue)' }}
            >
              View all
            </button>
          }
        >
          <div className="overflow-x-auto -mx-1 px-1">
            <table className="w-full text-sm min-w-[300px]" style={{ fontFamily: 'var(--admin-font)' }}>
              <thead>
                <tr className="text-left text-[11px]"
                  style={{ color: 'var(--admin-text-secondary)', borderBottom: '1px solid var(--admin-border)' }}>
                  <th className="font-medium pb-3 pr-4">Customer</th>
                  <th className="font-medium pb-3 pr-4">Date</th>
                  <th className="font-medium pb-3 text-right">Total Orders</th>
                </tr>
              </thead>
              <tbody>
                {realNewCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-8 text-center text-xs text-gray-400 font-medium">
                      No registered customers yet.
                    </td>
                  </tr>
                ) : (
                  realNewCustomers.map(c => (
                    <tr
                      key={c.name}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      style={{ borderTop: '1px solid var(--admin-border)' }}
                      onClick={() => navigate('/admin/customers')}
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <Avatar name={c.name} size={24} />
                          <span className="text-[13px] whitespace-nowrap" style={{ color: 'var(--admin-text)' }}>{c.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-[13px] whitespace-nowrap" style={{ color: 'var(--admin-text-secondary)' }}>{c.date}</td>
                      <td className="py-3 text-right text-[13px] font-medium" style={{ color: 'var(--admin-text)' }}>{c.orders}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Orders Status — Donut */}
        <Panel title="Orders Status">
          <div className="relative" style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value" nameKey="label"
                  innerRadius={58} outerRadius={88}
                  paddingAngle={2} stroke="none"
                  startAngle={90} endAngle={-270}
                >
                  {orderStatusData.map(s => <Cell key={s.label} fill={s.color} />)}
                </Pie>
                <Tooltip
                  formatter={(val, name) => [`${val} (${orderStatusData.find(s => s.label === name)?.percent})`, name]}
                  contentStyle={{
                    background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)',
                    borderRadius: 10, fontSize: 12, fontFamily: 'var(--admin-font)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-2xl font-bold leading-none" style={{ color: 'var(--admin-text)' }}>
                {totalOrders.toLocaleString()}
              </p>
              <p className="text-[11px] mt-1" style={{ color: 'var(--admin-text-secondary)' }}>Total Orders</p>
            </div>
          </div>

          {/* Legend — each row clickable → /admin/orders */}
          <div className="flex flex-col gap-2 mt-3">
            {orderStatusData.map(s => (
              <div
                key={s.label}
                className="flex items-center justify-between text-[12px] rounded-[6px] px-1 -mx-1 py-0.5 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => navigate('/admin/orders')}
              >
                <span className="flex items-center gap-2" style={{ color: 'var(--admin-text)' }}>
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                  {s.label}
                </span>
                <span className="font-medium tabular-nums" style={{ color: 'var(--admin-text-secondary)' }}>
                  {s.value} <span className="font-normal">({s.percent})</span>
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}