import { useState, useMemo } from 'react';
import {
  Star,
  Check,
  X,
  MessageSquare,
  ThumbsUp,
  Clock,
  Filter,
} from 'lucide-react';
import { getAdminData } from '../../../services/adminMockData';

function Avatar({ name, size = 28 }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const hue = (name.charCodeAt(0) * 47) % 360;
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

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" style={{ color: 'var(--admin-gold)' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={13}
          fill={star <= rating ? 'var(--admin-gold)' : 'none'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const { reviews: initialReviews } = getAdminData();
  const [reviews, setReviews] = useState(initialReviews);
  const [statusFilter, setStatusFilter] = useState('All');

  // Stats
  const totalCount = reviews.length;
  const approvedCount = useMemo(() => reviews.filter((r) => r.status === 'Approved').length, [reviews]);
  const pendingCount = useMemo(() => reviews.filter((r) => r.status === 'Pending').length, [reviews]);
  const avgRating = useMemo(() => {
    if (!totalCount) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / totalCount).toFixed(1);
  }, [reviews, totalCount]);

  const handleStatusChange = (id, newStatus) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const filteredReviews = useMemo(() => {
    if (statusFilter === 'All') return reviews;
    return reviews.filter((r) => r.status === statusFilter);
  }, [reviews, statusFilter]);

  return (
    <div className="flex flex-col gap-6" style={{ fontFamily: 'var(--admin-font)' }}>
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold" style={{ color: 'var(--admin-text)' }}>
          Product Reviews
        </h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--admin-text-secondary)' }}>
          Moderate customer feedback, review ratings, and control store approvals.
        </p>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
              Total Reviews
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-blue-bg)', color: 'var(--admin-blue)' }}
            >
              <MessageSquare size={16} />
            </div>
          </div>
          <p className="text-xl font-bold mt-3" style={{ color: 'var(--admin-text)' }}>
            {totalCount}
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
              Average Rating
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-yellow-bg)', color: 'var(--admin-gold)' }}
            >
              <Star size={16} fill="var(--admin-gold)" />
            </div>
          </div>
          <div className="flex items-baseline gap-2 mt-3">
            <span className="text-xl font-bold" style={{ color: 'var(--admin-text)' }}>
              {avgRating}
            </span>
            <span className="text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
              / 5.0
            </span>
          </div>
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
              Approved
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-green-bg)', color: 'var(--admin-green)' }}
            >
              <ThumbsUp size={16} />
            </div>
          </div>
          <p className="text-xl font-bold mt-3" style={{ color: 'var(--admin-text)' }}>
            {approvedCount}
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
              Pending Approval
            </span>
            <div
              className="w-8 h-8 rounded-[8px] flex items-center justify-center"
              style={{ background: 'var(--admin-yellow-bg)', color: 'var(--admin-yellow)' }}
            >
              <Clock size={16} />
            </div>
          </div>
          <p className="text-xl font-bold mt-3" style={{ color: 'var(--admin-text)' }}>
            {pendingCount}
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
        {/* Status Tabs */}
        <div className="flex items-center gap-2 border-b pb-3 overflow-x-auto" style={{ borderColor: 'var(--admin-border)' }}>
          {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className="px-3 py-1.5 text-xs rounded-[8px] font-medium transition-colors whitespace-nowrap"
              style={{
                background: statusFilter === tab ? 'var(--admin-blue-bg)' : 'transparent',
                color: statusFilter === tab ? 'var(--admin-blue)' : 'var(--admin-text-secondary)',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Reviews Table */}
        <div className="overflow-x-auto -mx-1 px-1">
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr
                className="text-left text-[11px]"
                style={{
                  color: 'var(--admin-text-secondary)',
                  borderBottom: '1px solid var(--admin-border)',
                }}
              >
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Product</th>
                <th className="pb-3 font-medium">Rating</th>
                <th className="pb-3 font-medium">Review</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReviews.map((r) => {
                const isApproved = r.status === 'Approved';
                const isRejected = r.status === 'Rejected';
                return (
                  <tr
                    key={r.id}
                    className="hover:bg-gray-50 transition-colors"
                    style={{ borderTop: '1px solid var(--admin-border)' }}
                  >
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <Avatar name={r.customer.name} size={26} />
                        <span className="text-xs font-medium" style={{ color: 'var(--admin-text)' }}>
                          {r.customer.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-xs font-medium" style={{ color: 'var(--admin-text)' }}>
                      {r.product.name}
                    </td>
                    <td className="py-3">
                      <StarRating rating={r.rating} />
                    </td>
                    <td className="py-3 text-xs max-w-[240px] truncate" style={{ color: 'var(--admin-text-secondary)' }} title={r.text}>
                      &ldquo;{r.text}&rdquo;
                    </td>
                    <td className="py-3">
                      <span
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{
                          background: isApproved
                            ? 'var(--admin-green-bg)'
                            : isRejected
                            ? 'var(--admin-red-bg)'
                            : 'var(--admin-yellow-bg)',
                          color: isApproved
                            ? 'var(--admin-green)'
                            : isRejected
                            ? 'var(--admin-red)'
                            : 'var(--admin-yellow)',
                        }}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {r.status !== 'Approved' && (
                          <button
                            onClick={() => handleStatusChange(r.id, 'Approved')}
                            className="p-1.5 rounded-[6px] transition-colors hover:bg-emerald-50"
                            style={{ color: 'var(--admin-green)' }}
                            title="Approve Review"
                          >
                            <Check size={15} />
                          </button>
                        )}
                        {r.status !== 'Rejected' && (
                          <button
                            onClick={() => handleStatusChange(r.id, 'Rejected')}
                            className="p-1.5 rounded-[6px] transition-colors hover:bg-rose-50"
                            style={{ color: 'var(--admin-red)' }}
                            title="Reject Review"
                          >
                            <X size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredReviews.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs" style={{ color: 'var(--admin-text-secondary)' }}>
                    No reviews in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
