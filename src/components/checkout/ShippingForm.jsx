import { useState, useEffect } from 'react';
import { Mail, User, Phone, MapPin, Building, Hash, Truck, Sparkles, CheckCircle } from 'lucide-react';
import { GOVERNORATE_RATES, calculateShippingFee } from '../../utils/shippingRates';
import { formatCurrency } from '../../utils/formatCurrency';
import { useAuthStore } from '../../store/useAuthStore';

export default function ShippingForm({ register, errors, watch, cart, setValue }) {
  const { user } = useAuthStore();
  const userEmailKey = user?.email ? user.email.toLowerCase() : 'guest';

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddrId, setSelectedAddrId] = useState(null);

  const inputClass = "w-full h-12 pl-11 pr-4 bg-[#FAF7F2] border rounded-xl text-[13px] outline-none transition-colors";
  
  const selectedGov = watch ? watch("shipping.governorate") : "";
  const subtotal = (cart || []).reduce((sum, item) => sum + ((item?.price || 0) * (item?.quantity || 1)), 0);
  const shippingInfo = calculateShippingFee(selectedGov, subtotal);

  const handleAutofillAddress = (addr) => {
    setSelectedAddrId(addr.id);
    if (setValue) {
      if (addr.fullName) setValue("shipping.fullName", addr.fullName, { shouldValidate: true });
      if (addr.phone) setValue("shipping.phone", addr.phone, { shouldValidate: true });
      if (addr.street || addr.address) setValue("shipping.address", addr.street || addr.address, { shouldValidate: true });
      if (addr.city) setValue("shipping.city", addr.city, { shouldValidate: true });
      if (addr.governorate) setValue("shipping.governorate", addr.governorate, { shouldValidate: true });
      if (user?.email) setValue("contact.email", user.email, { shouldValidate: true });
    }
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`aura_user_addresses_${userEmailKey}`) || localStorage.getItem('aura_current_user_addresses');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSavedAddresses(parsed);
          const defaultAddr = parsed.find((a) => a.isDefault) || parsed[0];
          if (defaultAddr) {
            handleAutofillAddress(defaultAddr);
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, [userEmailKey]);

  return (
    <div className="bg-white rounded-[32px] p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.04)] mb-8 font-[family-name:var(--font-sans)]">
      <h2 className="text-[14px] font-bold tracking-[0.2em] uppercase text-[#2C2C2C] mb-8 pb-4 border-b border-[#ECE6DD]">
        Contact Information
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="relative md:col-span-2">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Email Address *</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("contact.email")}
              type="email" 
              placeholder="you@example.com" 
              className={`${inputClass} ${errors.contact?.email ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.contact?.email && <p className="text-red-500 text-[11px] mt-1">{errors.contact.email.message}</p>}
        </div>
        <div className="md:col-span-2 flex items-center gap-3">
          <input type="checkbox" {...register("contact.newsletter")} id="newsletter" className="w-4 h-4 accent-[#C89A3D]" />
          <label htmlFor="newsletter" className="text-[12px] text-[#2C2C2C]">Email me with news and offers</label>
        </div>
      </div>

      <h2 className="text-[14px] font-bold tracking-[0.2em] uppercase text-[#2C2C2C] mb-8 pb-4 border-b border-[#ECE6DD]">
        Shipping Address
      </h2>

      {/* ── Saved Addresses Suggestion Bar ── */}
      {savedAddresses.length > 0 && (
        <div className="mb-8 p-5 bg-[#FAF7F2] rounded-2xl border border-[#C89A3D]/30 flex flex-col gap-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C89A3D] flex items-center gap-1.5">
              <Sparkles size={14} />
              <span>Suggested Saved Addresses</span>
            </span>
            <span className="text-[10px] text-gray-500 font-medium">Click any address to autofill</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {savedAddresses.map((addr) => {
              const isSelected = selectedAddrId === addr.id;
              return (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => handleAutofillAddress(addr)}
                  className={`p-3.5 rounded-xl text-left flex flex-col gap-1 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-white border-[#C89A3D] shadow-sm ring-1 ring-[#C89A3D]'
                      : 'bg-white/80 hover:bg-white border-[#ECE6DD] hover:border-[#C89A3D]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-gray-900 flex items-center gap-1.5">
                      <span>{addr.title || 'Shipping Address'}</span>
                      {addr.isDefault && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 bg-[#C89A3D]/15 text-[#C89A3D] rounded-full">
                          Default
                        </span>
                      )}
                    </span>
                    <CheckCircle
                      size={15}
                      className={isSelected ? 'text-[#C89A3D]' : 'text-gray-300'}
                    />
                  </div>
                  <p className="text-[11px] text-gray-600 line-clamp-1">{addr.street || addr.address}, {addr.city}</p>
                  <span className="text-[10px] font-mono text-gray-400">{addr.phone}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Full Name *</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("shipping.fullName")}
              type="text" 
              placeholder="Enter your full name" 
              className={`${inputClass} ${errors.shipping?.fullName ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.shipping?.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.fullName.message}</p>}
        </div>

        <div className="relative">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Phone Number *</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("shipping.phone")}
              type="tel" 
              placeholder="0123456789" 
              className={`${inputClass} ${errors.shipping?.phone ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.shipping?.phone && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.phone.message}</p>}
        </div>

        <div className="relative md:col-span-2">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Address *</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("shipping.address")}
              type="text" 
              placeholder="Street address, house number, etc." 
              className={`${inputClass} ${errors.shipping?.address ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.shipping?.address && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.address.message}</p>}
        </div>

        <div className="relative">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">City *</label>
          <div className="relative">
            <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("shipping.city")}
              type="text" 
              placeholder="Enter your city" 
              className={`${inputClass} ${errors.shipping?.city ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.shipping?.city && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.city.message}</p>}
        </div>

        {/* Governorate Select Dropdown with Rates */}
        <div className="relative">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Governorate *</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <select 
              {...register("shipping.governorate")}
              className={`${inputClass} ${errors.shipping?.governorate ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'} appearance-none cursor-pointer`}
            >
              <option value="">Select governorate</option>
              {Object.entries(GOVERNORATE_RATES).map(([key, data]) => (
                <option key={key} value={key}>
                  {key} — {data.rate} EGP
                </option>
              ))}
            </select>
          </div>
          {errors.shipping?.governorate && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.governorate.message}</p>}

          {/* Dynamic Shipping Rate Notice */}
          {selectedGov && (
            <div className="mt-2.5 p-3 bg-[#FAF7F2] border border-[#C89A3D]/30 rounded-xl flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2 text-[#2C2C2C]">
                <Truck size={14} className="text-[#C89A3D]" />
                <span>Shipping fee for {selectedGov}:</span>
              </div>
              {shippingInfo.isFree ? (
                <span className="font-bold text-[#10B981]">FREE 🚚 (Minimum reached)</span>
              ) : (
                <span className="font-bold text-[#C89A3D]">{formatCurrency(shippingInfo.fee)}</span>
              )}
            </div>
          )}
        </div>

        <div className="relative md:col-span-2">
          <label className="block text-[11px] font-bold text-[#777777] uppercase tracking-wider mb-2">Postal Code *</label>
          <div className="relative">
            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777777]" size={16} />
            <input 
              {...register("shipping.postalCode")}
              type="text" 
              placeholder="Enter postal code" 
              className={`${inputClass} ${errors.shipping?.postalCode ? 'border-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D]'}`} 
            />
          </div>
          {errors.shipping?.postalCode && <p className="text-red-500 text-[11px] mt-1">{errors.shipping.postalCode.message}</p>}
        </div>
        
        <div className="md:col-span-2 flex items-center gap-3">
          <input type="checkbox" {...register("shipping.saveInfo")} id="saveInfo" className="w-4 h-4 accent-[#C89A3D]" />
          <label htmlFor="saveInfo" className="text-[12px] text-[#2C2C2C]">Save this address for next time</label>
        </div>
      </div>
    </div>
  );
}
