import { useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { calculateTotals } from '../../utils/calculateTotals';
import { calculateShippingFee } from '../../utils/shippingRates';
import { useApplyCoupon } from '../../hooks/useApplyCoupon';
import { ShieldCheck, Tag, Loader2, Truck, Zap } from 'lucide-react';

export default function OrderSummary({ cart, control, register, watch, selectedMethodId }) {
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState("");
  
  const applyCouponMutation = useApplyCoupon();

  // Watch selected governorate and shipping method from form
  const selectedGovernorate = watch ? watch("shipping.governorate") : "";
  const currentShippingMethod = selectedMethodId || (watch ? watch("shippingMethod") : "standard") || "standard";

  // Calculate Subtotal
  const subtotal = (cart || []).reduce((sum, item) => sum + ((item?.price || 0) * (item?.quantity || 1)), 0);

  // Calculate Shipping fee based on Governorate, Subtotal & Shipping Method
  const { fee: shippingCost, originalFee, isFree, remainingForFree, limit, premiumExtra } = calculateShippingFee(selectedGovernorate, subtotal, currentShippingMethod);

  // Calculate Final Total (No tax as requested)
  const { total } = calculateTotals(cart || [], shippingCost, discountAmount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode) return;
    setCouponError("");

    const codeClean = couponCode.trim().toUpperCase();

    // Read Admin Promo Codes from localStorage
    let adminPromos = [];
    try {
      adminPromos = JSON.parse(localStorage.getItem('aura_admin_promos') || '[]');
    } catch (err) {
      console.error(err);
    }

    const matchedPromo = adminPromos.find(
      (p) => p.code?.toUpperCase() === codeClean && (p.status === 'Active' || p.status === 'Active / Scheduled')
    );

    if (matchedPromo) {
      let calcDiscount = 0;
      const val = parseFloat(matchedPromo.discountValue || matchedPromo.value || 10);
      const isPct = (matchedPromo.discountType || matchedPromo.type || '').toLowerCase().includes('percent');
      if (isPct) {
        calcDiscount = Math.round(subtotal * (val / 100));
      } else {
        calcDiscount = val;
      }
      setDiscountAmount(calcDiscount);
      setCouponError("");
    } else if (codeClean === 'AURA20' || codeClean === 'WELCOME10') {
      setDiscountAmount(codeClean === 'AURA20' ? Math.round(subtotal * 0.2) : 100);
      setCouponError("");
    } else {
      setCouponError("Invalid or expired coupon code.");
      setDiscountAmount(0);
    }
  };

  return (
    <div className="bg-white rounded-[32px] p-6 lg:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.04)] sticky top-24 font-[family-name:var(--font-sans)]">
      <h3 className="text-[13px] font-bold tracking-[0.2em] uppercase text-[#2C2C2C] mb-6">
        Order Summary
      </h3>

      {/* Free Shipping Progress Indicator */}
      <div className="mb-6 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#ECE6DD]">
        {isFree ? (
          <div className="flex items-center gap-2 text-[#10B981] font-bold text-[12px]">
            <Truck size={16} />
            <span>Congratulations! Free shipping activated for your order 🚚</span>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center text-[11px] font-semibold text-[#2C2C2C] mb-1.5">
              <span>Add {formatCurrency(remainingForFree)} to get free shipping</span>
              <span className="text-[#C89A3D] font-bold">{Math.min(100, Math.round((subtotal / limit) * 100))}%</span>
            </div>
            <div className="w-full h-2 bg-[#E5E0D8] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#C89A3D] to-[#D4B062] transition-all duration-300 rounded-full" 
                style={{ width: `${Math.min(100, (subtotal / limit) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Cart Items List */}
      <div className="flex flex-col gap-5 mb-6 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
        {cart.map((item) => (
          <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4">
            <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#FAF7F2] shrink-0 border border-[#ECE6DD]/60">
              <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-0.5">
              <div>
                <h4 className="text-[13px] font-bold text-[#2C2C2C] leading-snug mb-0.5">{item.name}</h4>
                <p className="text-[11px] text-[#777777]">Size: {item.size} • Color: {item.color}</p>
                <p className="text-[11px] text-[#777777]">Qty: {item.quantity}</p>
              </div>
              <div className="text-[13px] font-bold text-[#2C2C2C] text-right">
                {formatCurrency(item.price * item.quantity)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calculation Lines */}
      <div className="flex flex-col gap-3 py-5 border-t border-b border-[#ECE6DD]/60 mb-6">
        <div className="flex justify-between items-center text-[13px]">
          <span className="text-[#777777]">Subtotal</span>
          <span className="font-bold text-[#2C2C2C]">{formatCurrency(subtotal)}</span>
        </div>

        {/* Shipping Line */}
        <div className="flex justify-between items-center text-[13px]">
          <div className="flex items-center gap-1.5 text-[#777777]">
            <span>Shipping</span>
            {selectedGovernorate && <span className="text-[11px] text-[#999999]">({selectedGovernorate})</span>}
            {currentShippingMethod === 'premium' && (
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#C89A3D]/15 text-[#C89A3D] text-[9px] font-bold rounded">
                <Zap size={10} /> Premium (+100 EGP)
              </span>
            )}
          </div>

          {isFree ? (
            currentShippingMethod === 'premium' ? (
              <div className="flex items-center gap-1.5">
                <span className="line-through text-[#999999] text-[11px]">{formatCurrency(originalFee)}</span>
                <span className="font-bold text-[#C89A3D]">{formatCurrency(premiumExtra)} (Premium)</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="line-through text-[#999999] text-[11px]">{formatCurrency(originalFee)}</span>
                <span className="font-bold text-[#10B981]">FREE</span>
              </div>
            )
          ) : (
            <span className="font-bold text-[#2C2C2C]">{formatCurrency(shippingCost)}</span>
          )}
        </div>

        {discountAmount > 0 && (
          <div className="flex justify-between items-center text-[13px]">
            <span className="text-[#777777]">Discount</span>
            <span className="font-bold text-[#C89A3D]">-{formatCurrency(discountAmount)}</span>
          </div>
        )}
      </div>

      {/* Total Amount */}
      <div className="flex justify-between items-center mb-8">
        <span className="text-[14px] font-bold tracking-[0.1em] uppercase text-[#2C2C2C]">Total</span>
        <span className="text-[22px] font-serif font-bold text-[#C89A3D]">{formatCurrency(total)}</span>
      </div>

      {/* Coupon Input */}
      <div className="flex gap-2 mb-6">
        <div className="relative flex-1">
          <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon(e)}
            placeholder="Apply coupon code"
            className="w-full h-12 pl-11 pr-4 bg-[#FAF7F2] border border-[#ECE6DD] rounded-xl text-[13px] outline-none focus:border-[#C89A3D] transition-colors"
          />
        </div>
        <button
          type="button"
          onClick={handleApplyCoupon}
          disabled={applyCouponMutation.isPending || !couponCode}
          className="h-12 px-6 rounded-xl border border-[#C89A3D] text-[#C89A3D] text-[11px] font-bold tracking-widest uppercase hover:bg-[#C89A3D] hover:text-white transition-all disabled:opacity-50 flex items-center justify-center"
        >
          {applyCouponMutation.isPending ? <Loader2 size={16} className="animate-spin" /> : "Apply"}
        </button>
      </div>
      {couponError && <p className="text-red-500 text-[11px] mt-[-16px] mb-4 pl-2">{couponError}</p>}
      
      {discountAmount > 0 && (
        <div className="bg-[#FAF7F2] rounded-xl p-4 flex items-start gap-3 mb-6 border border-[#ECE6DD]">
          <Tag className="text-[#C89A3D] mt-0.5 shrink-0" size={16} />
          <div>
            <p className="text-[12px] font-bold text-[#2C2C2C]">You saved {formatCurrency(discountAmount)} on this order</p>
          </div>
        </div>
      )}

      {/* Trust Badges */}
      <div className="flex items-center gap-3 bg-[#FAF7F2] rounded-xl p-4 border border-[#ECE6DD]">
        <ShieldCheck className="text-[#C89A3D] shrink-0" size={20} />
        <div>
          <p className="text-[12px] font-bold text-[#2C2C2C]">Secure Checkout</p>
          <p className="text-[11px] text-[#777777]">Your information is 100% protected</p>
        </div>
      </div>
    </div>
  );
}
