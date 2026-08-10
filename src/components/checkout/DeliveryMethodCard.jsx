import { motion } from 'framer-motion';
import { Truck, Zap, Shield, HelpCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const getIcon = (iconName) => {
  switch (iconName?.toLowerCase()) {
    case 'truck': return Truck;
    case 'zap': return Zap;
    case 'shield': return Shield;
    default: return HelpCircle;
  }
};

export default function DeliveryMethodCard({ method, isSelected, onSelect, governorateRate = 60, isFreeShipping = false }) {
  const Icon = getIcon(method.icon);

  // Calculate calculated price for display
  const extra = method._id === 'premium' ? 100 : 0;
  const calculatedPrice = isFreeShipping ? extra : governorateRate + extra;

  return (
    <motion.div
      whileHover={method.available ? { scale: 1.01 } : {}}
      whileTap={method.available ? { scale: 0.99 } : {}}
      onClick={() => method.available && onSelect(method._id)}
      className={`relative w-full rounded-2xl border p-5 md:p-6 cursor-pointer transition-all duration-300 flex items-center justify-between font-[family-name:var(--font-sans)]
        ${!method.available ? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200' : 
          isSelected ? 'border-[#C89A3D] bg-[#FAF7F2] shadow-[0_0_20px_rgba(200,154,61,0.15)]' : 'border-[#ECE6DD] bg-white hover:border-[#C89A3D] hover:shadow-[0_10px_30px_rgba(0,0,0,0.03)]'
        }`}
    >
      <div className="flex items-center gap-4 md:gap-6">
        {/* Radio Indicator */}
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-300
          ${isSelected ? 'border-[#C89A3D]' : 'border-[#ECE6DD]'}`}
        >
          {isSelected && (
            <motion.div
              layoutId="radio-indicator"
              className="w-2.5 h-2.5 rounded-full bg-[#C89A3D]"
            />
          )}
        </div>

        {/* Icon */}
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#C89A3D]/15 text-[#C89A3D]' : 'bg-gray-100 text-gray-500'}`}>
          <Icon size={22} strokeWidth={1.75} />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className={`text-[14px] font-bold ${isSelected ? 'text-[#2C2C2C]' : 'text-[#2C2C2C]'}`}>
              {method.name}
            </span>
            {method._id === 'premium' && (
              <span className="text-[9px] font-bold uppercase tracking-wider bg-[#C89A3D] text-white px-2 py-0.5 rounded-full">
                Fast (+100 EGP)
              </span>
            )}
          </div>
          <span className="text-[12px] text-[#777777] mt-0.5">{method.estimatedDays}</span>
          <span className="text-[11px] text-[#888888] mt-0.5">{method.description}</span>
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-col items-end text-right shrink-0 ml-4">
        {calculatedPrice === 0 ? (
          <>
            <span className="text-[14px] font-bold text-[#10B981]">FREE</span>
            <span className="text-[11px] line-through text-[#999999]">{formatCurrency(governorateRate)}</span>
          </>
        ) : (
          <>
            <span className="text-[15px] font-bold text-[#C89A3D]">{formatCurrency(calculatedPrice)}</span>
            {method._id === 'premium' && (
              <span className="text-[10px] text-[#777777]">+100 EGP Premium</span>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}
