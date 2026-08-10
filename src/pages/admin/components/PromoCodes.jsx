import { useState, useMemo } from 'react';
import {
  Tag,
  Plus,
  X,
  Percent,
  DollarSign,
  TrendingUp,
  Check,
} from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

export default function PromoCodes() {
  const { promoCodes: initialCodes } = getAdminData();
  const [codes, setCodes] = useState(initialCodes);
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [newCode, setNewCode] = useState({
    code: '',
    type: 'percentage',
    value: '',
    minPurchase: '0',
    usageLimit: '100',
    endDate: '',
  });

  const activeCount = useMemo(() => codes.filter((c) => c.active).length, [codes]);
  const totalUsed = useMemo(() => codes.reduce((sum, c) => sum + c.usedCount, 0), [codes]);

  const toggleCodeActive = (id) => {
    setCodes((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
  };

  const filteredCodes = useMemo(() => {
    if (filter === 'Active') return codes.filter((c) => c.active);
    if (filter === 'Inactive') return codes.filter((c) => !c.active);
    return codes;
  }, [codes, filter]);

  const handleCreateCode = (e) => {
    e.preventDefault();
    if (!newCode.code || !newCode.value) return;

    const created = {
      id: `promo-${Date.now()}`,
      code: newCode.code.toUpperCase().trim(),
      type: newCode.type,
      value: Number(newCode.value),
      minPurchase: Number(newCode.minPurchase),
      usageLimit: Number(newCode.usageLimit),
      usedCount: 0,
      startDate: new Date().toISOString(),
      endDate: newCode.endDate ? new Date(newCode.endDate).toISOString() : new Date(Date.now() + 30 * 86400000).toISOString(),
      active: true,
    };

    setCodes([created, ...codes]);
    setShowModal(false);
    setNewCode({
      code: '',
      type: 'percentage',
      value: '',
      minPurchase: '0',
      usageLimit: '100',
      endDate: '',
    });
  };

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold" style={{ color: 'var(--admin-text)' }}>
            Promo & Discount Codes
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
            Create and manage promotional discount coupons for store customers.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-[10px] text-white transition-opacity hover:opacity-90"
          style={{ background: 'var(--admin-blue)' }}
        >
          <Plus size={15} />
          <span>Add New Code</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          className="p-4 rounded-[14px] flex flex-col justify-between"
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
              Active Promo Codes
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-green-bg)', color: 'var(--admin-green)' }}
            >
              <Tag size={16} />
            </div>
          </div>
          <p className="text-xl font-bold mt-3" style={{ color: 'var(--admin-text)' }}>
            {activeCount}
          </p>
        </div>

        <div
          className="p-4 rounded-[14px] flex flex-col justify-between"
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
              Total Uses
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-purple-bg)', color: 'var(--admin-purple)' }}
            >
              <TrendingUp size={16} />
            </div>
          </div>
          <p className="text-xl font-bold mt-3" style={{ color: 'var(--admin-text)' }}>
            {totalUsed}
          </p>
        </div>

        <div
          className="p-4 rounded-[14px] flex flex-col justify-between"
          style={{
            background: 'var(--admin-bg-secondary)',
            border: '1px solid var(--admin-border)',
            boxShadow: 'var(--admin-shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
              Discount Types
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-orange-bg)', color: 'var(--admin-orange)' }}
            >
              <Percent size={16} />
            </div>
          </div>
          <p className="text-xs font-medium mt-3" style={{ color: 'var(--admin-text)' }}>
            Percentage % & Fixed Amount (EGP)
          </p>
        </div>
      </div>

      {/* Main Container */}
      <div
        className="rounded-[14px] p-5 flex flex-col gap-4"
        style={{
          background: 'var(--admin-bg-secondary)',
          border: '1px solid var(--admin-border)',
          boxShadow: 'var(--admin-shadow-sm)',
        }}
      >
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
          {['All', 'Active', 'Inactive'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className="px-3 py-1.5 text-xs rounded-[8px] font-medium transition-colors"
              style={{
                background: filter === tab ? 'var(--admin-blue-bg)' : 'transparent',
                color: filter === tab ? 'var(--admin-blue)' : 'var(--admin-text-secondary)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Promo Codes Table */}
        <div className="overflow-x-auto -mx-1 px-1">
          <table className="w-full text-sm min-w-[650px]">
            <thead>
              <tr
                className="text-left text-[11px]"
                style={{
                  color: 'var(--admin-text-secondary)',
                  borderBottom: '1px solid var(--admin-border)',
                }}
              >
                <th className="pb-3 font-medium">Code</th>
                <th className="pb-3 font-medium">Discount</th>
                <th className="pb-3 font-medium">Min. Order</th>
                <th className="pb-3 font-medium">Usage Progress</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Active Switch</th>
              </tr>
            </thead>
            <tbody>
              {filteredCodes.map((c) => {
                const pct = Math.min(100, Math.round((c.usedCount / c.usageLimit) * 100));
                const isHighUsage = pct > 80;

                return (
                  <tr
                    key={c.id}
                    className="hover:bg-gray-50 transition-colors"
                    style={{ borderTop: '1px solid var(--admin-border)' }}
                  >
                    <td className="py-3 font-mono font-bold text-xs" style={{ color: 'var(--admin-blue)' }}>
                      <span className="px-2.5 py-1 rounded-[6px] bg-indigo-50 border border-indigo-100">
                        {c.code}
                      </span>
                    </td>
                    <td className="py-3 text-xs font-semibold" style={{ color: 'var(--admin-text)' }}>
                      {c.type === 'percentage' ? `${c.value}% OFF` : `EGP ${c.value} OFF`}
                    </td>
                    <td className="py-3 text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                      EGP {c.minPurchase}
                    </td>
                    <td className="py-3 text-xs w-[180px]">
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between text-[11px]" style={{ color: 'var(--admin-text-secondary)' }}>
                          <span>
                            {c.usedCount} / {c.usageLimit}
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--admin-border)' }}>
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${pct}%`,
                              background: isHighUsage ? 'var(--admin-red)' : 'var(--admin-blue)',
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <span
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{
                          background: c.active ? 'var(--admin-green-bg)' : 'var(--admin-red-bg)',
                          color: c.active ? 'var(--admin-green)' : 'var(--admin-red)',
                        }}
                      >
                        {c.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => toggleCodeActive(c.id)}
                        className={`w-9 h-5 rounded-full p-0.5 transition-colors relative inline-block`}
                        style={{
                          background: c.active ? 'var(--admin-green)' : 'var(--admin-border)',
                        }}
                      >
                        <span
                          className={`w-4 h-4 rounded-full bg-white block transition-transform ${
                            c.active ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div
            className="w-full max-w-md rounded-[16px] p-6 flex flex-col gap-4 shadow-xl"
            style={{
              background: 'var(--admin-bg-secondary)',
              border: '1px solid var(--admin-border)',
            }}
          >
            <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--admin-border)' }}>
              <h3 className="text-base font-semibold" style={{ color: 'var(--admin-text)' }}>
                Create New Promo Code
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-[6px] hover:bg-gray-100"
                style={{ color: 'var(--admin-text-secondary)' }}
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreateCode} className="flex flex-col gap-3 text-xs">
              <div>
                <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                  Coupon Code
                </label>
                <input
                  type="text"
                  placeholder="e.g. SUMMER25"
                  required
                  value={newCode.code}
                  onChange={(e) => setNewCode({ ...newCode, code: e.target.value })}
                  className="w-full px-3 py-2 rounded-[8px] focus:outline-none uppercase font-mono"
                  style={{
                    background: 'var(--admin-bg)',
                    border: '1px solid var(--admin-border)',
                    color: 'var(--admin-text)',
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Type
                  </label>
                  <select
                    value={newCode.type}
                    onChange={(e) => setNewCode({ ...newCode, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{
                      background: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text)',
                    }}
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (EGP)</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Value
                  </label>
                  <input
                    type="number"
                    placeholder="20"
                    required
                    value={newCode.value}
                    onChange={(e) => setNewCode({ ...newCode, value: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{
                      background: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text)',
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Min Purchase (EGP)
                  </label>
                  <input
                    type="number"
                    value={newCode.minPurchase}
                    onChange={(e) => setNewCode({ ...newCode, minPurchase: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{
                      background: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text)',
                    }}
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium" style={{ color: 'var(--admin-text)' }}>
                    Usage Limit
                  </label>
                  <input
                    type="number"
                    value={newCode.usageLimit}
                    onChange={(e) => setNewCode({ ...newCode, usageLimit: e.target.value })}
                    className="w-full px-3 py-2 rounded-[8px] focus:outline-none"
                    style={{
                      background: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text)',
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-4 pt-3 border-t" style={{ borderColor: 'var(--admin-border)' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-[8px] font-medium"
                  style={{ border: '1px solid var(--admin-border)', color: 'var(--admin-text-secondary)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-[8px] font-medium text-white"
                  style={{ background: 'var(--admin-blue)' }}
                >
                  Create Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
