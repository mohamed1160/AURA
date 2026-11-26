import { useState } from 'react';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ChevronRight,
  Eye,
  RotateCcw,
  FileText,
  Sparkles,
  MapPin,
  CreditCard,
  X,
} from 'lucide-react';

const MOCK_USER_ORDERS = [
  {
    id: 'AURA-1024',
    date: '20 May 2024, 04:30 PM',
    status: 'Delivered',
    statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle,
    total: 'EGP 2,450',
    paymentMethod: 'Vodafone Cash (01012345678)',
    shippingAddress: 'Building 12, 90th Street, 5th Settlement, New Cairo',
    governorate: 'Cairo',
    items: [
      {
        name: 'AURA Ancient Pharaoh Hoodie',
        size: 'L',
        color: 'Black / Gold',
        qty: 1,
        price: '1,250 EGP',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=300&auto=format&fit=crop',
      },
      {
        name: 'AURA Ankh Premium Polo',
        size: 'L',
        color: 'White',
        qty: 2,
        price: '600 EGP',
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=300&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'AURA-1023',
    date: '15 May 2024, 11:15 AM',
    status: 'Shipped',
    statusColor: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: Truck,
    total: 'EGP 1,850',
    paymentMethod: 'InstaPay (aura@instapay)',
    shippingAddress: 'Apartment 4B, Gamal Abdel Nasser St, Miammi, Alexandria',
    governorate: 'Alexandria',
    items: [
      {
        name: 'AURA Scarab Signature Oversized Tee',
        size: 'M',
        color: 'Beige',
        qty: 2,
        price: '925 EGP',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=300&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'AURA-1022',
    date: '10 May 2024, 08:20 PM',
    status: 'Processing',
    statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: Clock,
    total: 'EGP 650',
    paymentMethod: 'Cash On Delivery',
    shippingAddress: 'Villa 14, Al-Yasmine District, Sheikh Zayed, Giza',
    governorate: 'Giza',
    items: [
      {
        name: 'AURA Horus Luxury Cap',
        size: 'One Size',
        color: 'Gold',
        qty: 1,
        price: '650 EGP',
        image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=300&auto=format&fit=crop',
      },
    ],
  },
];

import { useAuthStore } from '../../store/useAuthStore';

export default function Orders() {
  const { user } = useAuthStore();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const allOrders = JSON.parse(localStorage.getItem('aura_customer_orders') || '[]');
  const userOrders = allOrders.filter(
    (o) => o.customer?.email?.toLowerCase() === user?.email?.toLowerCase()
  );

  const filteredOrders = userOrders.filter((ord) => {
    if (activeFilter === 'All') return true;
    return (ord.status || ord.orderStatus) === activeFilter;
  });

  return (
    <div className="flex flex-col gap-6 font-sans text-gray-800 relative">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-700 animate-bounce">
          <Sparkles size={16} className="text-[#C89A3D]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900">My Orders</h2>
          <p className="text-xs text-gray-500 mt-0.5">Track your order history and view invoices</p>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Delivered', 'Shipped', 'Processing'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveFilter(tab)}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeFilter === tab
                ? 'bg-gray-900 text-white shadow-xs'
                : 'text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders Cards List */}
      <div className="flex flex-col gap-4">
        {filteredOrders.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-100 text-xs text-gray-400">
            No orders found matching status "{activeFilter}".
          </div>
        ) : (
          filteredOrders.map((ord) => (
            <div key={ord.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex flex-col gap-4 hover:shadow-md transition-all">
              {/* Order Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF6EC] text-[#C89A3D] flex items-center justify-center font-bold text-xs shrink-0">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Order #{ord.id}</h3>
                    <p className="text-[11px] text-gray-400 font-medium">Placed on {ord.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${ord.statusColor}`}>
                    {ord.status}
                  </span>
                  <span className="font-extrabold text-gray-900 text-sm">{ord.total}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="flex flex-col gap-3">
                {ord.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs gap-3">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl border border-gray-200" />
                      <div>
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <p className="text-[11px] text-gray-400">
                          Size: {item.size} | Color: {item.color} | Qty: {item.qty}
                        </p>
                      </div>
                    </div>

                    <span className="font-bold text-gray-900 text-xs shrink-0">{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs">
                <div className="flex items-center gap-2 text-gray-500 text-[11px]">
                  <CreditCard size={14} className="text-[#C89A3D]" />
                  <span>{ord.paymentMethod}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(ord)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-bold border border-gray-200 cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => triggerToast(`Reordering items from Order #${ord.id}... 🛍️`)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C89A3D] hover:bg-[#b58832] text-white rounded-xl font-bold cursor-pointer shadow-2xs"
                  >
                    <RotateCcw size={14} />
                    <span>Reorder</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-gray-100 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Package size={18} className="text-[#C89A3D]" />
                <span>Order Summary #{selectedOrder.id}</span>
              </h3>
              <button type="button" onClick={() => setSelectedOrder(null)} className="p-1 text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-2 text-xs">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="font-semibold text-gray-500 block">Shipping Address:</span>
                <span className="font-bold text-gray-900 block mt-0.5">{selectedOrder.shippingAddress}</span>
              </div>

              <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100">
                <span className="font-semibold text-purple-900 block">Payment Info:</span>
                <span className="font-bold text-purple-950 block mt-0.5">{selectedOrder.paymentMethod}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 text-xs font-bold text-white bg-[#C89A3D] hover:bg-[#b58832] rounded-xl cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
