import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import { TrendingUp, ShoppingCart, Users, DollarSign } from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

const COLORS = ['#5b8def','#2fbf82','#7c6ef2','#f0a45c','#f0605c'];

function Panel({ title, children, className = '' }) {
  return (
    <div
      className={`rounded-[14px] p-5 ${className}`}
      style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)', fontFamily: 'var(--admin-font)' }}
    >
      <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--admin-text)' }}>{title}</h3>
      {children}
    </div>
  );
}

function Stat({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-[14px] p-4 flex items-center gap-4"
      style={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', boxShadow: 'var(--admin-shadow-sm)' }}>
      <div className="w-10 h-10 rounded-[10px] flex items-center justify-center"
        style={{ background: `var(--admin-${color}-bg)`, color: `var(--admin-${color})` }}>
        <Icon size={18} strokeWidth={1.8} />
      </div>
      <div>
        <p className="text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>{label}</p>
        <p className="text-lg font-semibold" style={{ color: 'var(--admin-text)' }}>{value}</p>
      </div>
    </div>
  );
}

export default function Reports() {
  const { orders, customers, products, salesLastMonth } = getAdminData();

  const paidOrders   = useMemo(() => orders.filter(o => o.paymentStatus === 'Paid'), [orders]);
  const totalRevenue = useMemo(() => paidOrders.reduce((s, o) => s + o.total, 0), [paidOrders]);
  const avgOrder     = useMemo(() => paidOrders.length ? Math.round(totalRevenue / paidOrders.length) : 0, [paidOrders, totalRevenue]);

  /* Monthly bar data */
  const monthlyData = useMemo(() => {
    const map = {};
    orders.forEach(o => {
      const m = new Date(o.createdAt).toLocaleString('en-US', { month: 'short' });
      map[m] = (map[m] || 0) + (o.paymentStatus === 'Paid' ? o.total : 0);
    });
    return Object.entries(map).map(([month, revenue]) => ({ month, revenue }));
  }, [orders]);

  /* Order status distribution */
  const statusDist = useMemo(() => {
    const map = {};
    orders.forEach(o => { map[o.orderStatus] = (map[o.orderStatus] || 0) + 1; });
    return Object.entries(map).map(([label, value]) => ({ label, value }));
  }, [orders]);

  /* Top categories */
  const catData = useMemo(() => {
    const map = {};
    products.forEach(p => { map[p.category] = (map[p.category] || 0) + p.soldCount; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, sold]) => ({ name, sold }));
  }, [products]);

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>
      <div>
        <h1 className="text-xl font-semibold" style={{ color: 'var(--admin-text)' }}>Reports & Analytics</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>Overview of store performance metrics.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Stat label="Total Revenue"    value={`EGP ${totalRevenue.toLocaleString()}`} icon={DollarSign}   color="green"  />
        <Stat label="Total Orders"     value={orders.length}                           icon={ShoppingCart} color="blue"   />
        <Stat label="Total Customers"  value={customers.length}                        icon={Users}        color="purple" />
        <Stat label="Avg. Order Value" value={`EGP ${avgOrder.toLocaleString()}`}      icon={TrendingUp}   color="orange" />
      </div>

      {/* Revenue trend + Order status */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-5">
        <Panel title="Revenue – Last 30 Days">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={salesLastMonth} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--admin-border)" />
              <XAxis dataKey="date" axisLine={false} tickLine={false}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
                interval={4} />
              <YAxis axisLine={false} tickLine={false} width={65}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
                tickFormatter={v => `EGP ${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', borderRadius: 10, fontSize: 12, fontFamily: 'var(--admin-font)' }}
                formatter={v => [`EGP ${v.toLocaleString()}`, 'Sales']}
              />
              <Line type="monotone" dataKey="sales" stroke="var(--admin-blue)" strokeWidth={2.5}
                dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Order Status Distribution">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={statusDist} dataKey="value" nameKey="label"
                innerRadius={55} outerRadius={85} paddingAngle={2} stroke="none">
                {statusDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', borderRadius: 10, fontSize: 12, fontFamily: 'var(--admin-font)' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {statusDist.map((s, i) => (
              <span key={s.label} className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {s.label} ({s.value})
              </span>
            ))}
          </div>
        </Panel>
      </div>

      {/* Monthly revenue bar + top categories */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.6fr_1fr] gap-5">
        <Panel title="Monthly Revenue">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--admin-border)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }} />
              <YAxis axisLine={false} tickLine={false} width={65}
                tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)', fontFamily: 'var(--admin-font)' }}
                tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: 'var(--admin-bg-secondary)', border: '1px solid var(--admin-border)', borderRadius: 10, fontSize: 12, fontFamily: 'var(--admin-font)' }}
                formatter={v => [`EGP ${v.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="var(--admin-blue)" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="Top Categories by Sales">
          <div className="flex flex-col gap-3 mt-2">
            {catData.map((c, i) => {
              const max = catData[0].sold;
              const pct = max > 0 ? (c.sold / max) * 100 : 0;
              return (
                <div key={c.name}>
                  <div className="flex justify-between text-[13px] mb-1.5">
                    <span style={{ color: 'var(--admin-text)' }}>{c.name}</span>
                    <span style={{ color: 'var(--admin-text-secondary)' }}>{c.sold} sold</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--admin-border)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: COLORS[i % COLORS.length] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}
