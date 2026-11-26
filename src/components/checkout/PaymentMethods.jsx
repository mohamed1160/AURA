import { useState } from 'react';
import { UploadCloud, CheckCircle2, Copy, Check, Trash2, Banknote, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { calculateTotals } from '../../utils/calculateTotals';

import instapayIcon from '../../assets/icons/instapay-icon.png';
import vodafoneIcon from '../../assets/icons/vodafoneCash-icon.png';
import codIcon from '../../assets/icons/cashOnDelivery-icon.png';

export default function PaymentMethods({ register, errors, watch, setValue, cart }) {
  const selectedMethod = watch("paymentMethod");
  const transferReceipt = watch("transferReceipt");

  const [copiedNumber, setCopiedNumber] = useState(false);
  const [copiedIPA, setCopiedIPA] = useState(false);

  const { total } = calculateTotals(cart || []);

  const adminSettings = (() => {
    try {
      const s = localStorage.getItem('aura_admin_settings');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  })();

  const walletNumber = adminSettings?.paymentSettings?.vodafoneCash?.phoneNumber || "01012345678";
  const instapayIPA = adminSettings?.paymentSettings?.instapay?.handle || "aura@instapay";

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'number') {
      setCopiedNumber(true);
      setTimeout(() => setCopiedNumber(false), 2000);
    } else {
      setCopiedIPA(true);
      setTimeout(() => setCopiedIPA(false), 2000);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file (PNG, JPG, JPEG, WEBP)');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setValue("transferReceipt", event.target?.result, { shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveReceipt = () => {
    setValue("transferReceipt", "", { shouldValidate: true });
  };

  const methods = [
    {
      id: "instapay",
      label: "InstaPay",
      subtitle: "Instant bank & wallet transfer",
      iconImg: instapayIcon,
    },
    {
      id: "vodafone",
      label: "Vodafone Cash",
      subtitle: "Direct wallet transfer",
      iconImg: vodafoneIcon,
    },
    {
      id: "cod",
      label: "Cash on Delivery",
      subtitle: "Pay cash upon delivery",
      iconImg: codIcon,
    },
  ];

  return (
    <div className="bg-white rounded-[32px] p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.04)] mb-8 font-[family-name:var(--font-sans)]">
      <h2 className="text-[14px] font-bold tracking-[0.2em] uppercase text-[#2C2C2C] mb-8 pb-4 border-b border-[#ECE6DD]">
        Payment Method
      </h2>

      {/* Hidden inputs registered to react-hook-form */}
      <input type="hidden" {...register("paymentMethod")} />
      <input type="hidden" {...register("transferReceipt")} />

      {/* Payment Selection List */}
      <div className="flex flex-col gap-4 mb-8">
        {methods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <div
              key={method.id}
              onClick={() => setValue("paymentMethod", method.id, { shouldValidate: true })}
              className={`relative flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-all duration-200 ${
                isSelected 
                  ? 'border-[#C89A3D] bg-[#FAF7F2] shadow-sm' 
                  : 'border-[#ECE6DD] hover:border-[#C89A3D]/50 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                  isSelected ? 'border-[#C89A3D]' : 'border-[#ECE6DD]'
                }`}>
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#C89A3D]" />}
                </div>

                <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#FAF7F2] p-1.5 flex items-center justify-center border border-[#ECE6DD]/60">
                  <img src={method.iconImg} alt={method.label} className="w-full h-full object-contain" />
                </div>

                <div className="flex flex-col">
                  <span className={`text-[14px] font-bold ${isSelected ? 'text-[#2C2C2C]' : 'text-[#555555]'}`}>
                    {method.label}
                  </span>
                  <span className="text-[11px] text-[#777777]">
                    {method.subtitle}
                  </span>
                </div>
              </div>

              {isSelected && (
                <span className="text-[11px] font-bold text-[#C89A3D] uppercase tracking-wider hidden sm:inline-block">
                  Selected
                </span>
              )}
            </div>
          );
        })}
      </div>

      {errors.paymentMethod && (
        <p className="text-red-500 text-[11px] mb-4 font-medium flex items-center gap-1">
          <AlertCircle size={14} /> {errors.paymentMethod.message}
        </p>
      )}

      {/* Transfer Details & Proof Upload for InstaPay / Vodafone Cash */}
      {(selectedMethod === "instapay" || selectedMethod === "vodafone") && (
        <div className="bg-[#FAF7F2] border border-[#C89A3D]/30 rounded-2xl p-6 transition-all animate-fadeIn">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D8] mb-4">
            <h3 className="text-[13px] font-bold text-[#2C2C2C] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C89A3D]"></span>
              {selectedMethod === "instapay" ? "InstaPay Transfer Details" : "Vodafone Cash Transfer Details"}
            </h3>
            <span className="text-[11px] font-semibold text-[#777777]">Transfer Details</span>
          </div>

          {/* Amount to transfer */}
          <div className="bg-white rounded-xl p-4 mb-4 border border-[#E5E0D8] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <p className="text-[11px] text-[#777777]">Required Amount:</p>
              <p className="text-[20px] font-serif font-bold text-[#C89A3D]">{formatCurrency(total)}</p>
            </div>
            <span className="px-3 py-1 bg-[#FAF7F2] border border-[#C89A3D]/30 text-[#C89A3D] text-[10px] font-bold uppercase rounded-lg">
              Exact Amount Required
            </span>
          </div>

          {/* Transfer Details — Vodafone: wallet number only, InstaPay: IPA link only */}
          <div className="grid grid-cols-1 gap-3 mb-6">
            {selectedMethod === "vodafone" && (
              <div className="bg-white p-3.5 rounded-xl border border-[#E5E0D8] flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#777777] font-semibold">Wallet Phone Number</p>
                  <p className="text-[14px] font-bold text-[#2C2C2C] tracking-wide">{walletNumber}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(walletNumber, 'number')}
                  className="flex items-center gap-1 text-[11px] font-bold text-[#C89A3D] hover:bg-[#FAF7F2] px-2.5 py-1.5 rounded-lg border border-[#C89A3D]/30 transition-colors"
                >
                  {copiedNumber ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                  <span>{copiedNumber ? "Copied" : "Copy"}</span>
                </button>
              </div>
            )}

            {selectedMethod === "instapay" && (
              <div className="bg-white p-3.5 rounded-xl border border-[#E5E0D8] flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-[#777777] font-semibold">InstaPay IPA Address</p>
                  <p className="text-[14px] font-bold text-[#2C2C2C] tracking-wide">{instapayIPA}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(instapayIPA, 'ipa')}
                  className="flex items-center gap-1 text-[11px] font-bold text-[#C89A3D] hover:bg-[#FAF7F2] px-2.5 py-1.5 rounded-lg border border-[#C89A3D]/30 transition-colors"
                >
                  {copiedIPA ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                  <span>{copiedIPA ? "Copied" : "Copy"}</span>
                </button>
              </div>
            )}
          </div>

          {/* Receipt Screenshot Upload Section */}
          <div className="mt-4">
            <label className="block text-[12px] font-bold text-[#2C2C2C] mb-2">
              Attach Payment Receipt <span className="text-red-500">*</span>
            </label>

            {!transferReceipt ? (
              <label className="relative border-2 border-dashed border-[#D4C4A0] hover:border-[#C89A3D] bg-white rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-[#FAF7F2]/50 group text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-[#FAF7F2] group-hover:bg-white text-[#C89A3D] flex items-center justify-center mb-3 transition-colors">
                  <UploadCloud size={24} />
                </div>
                <p className="text-[12px] font-bold text-[#2C2C2C] mb-1">
                  Click to upload transfer receipt or drag image here
                </p>
                <p className="text-[10px] text-[#777777]">
                  (PNG, JPG, JPEG, WEBP)
                </p>
              </label>
            ) : (
              <div className="bg-white border border-green-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={transferReceipt}
                    alt="Receipt Preview"
                    className="w-16 h-16 rounded-xl object-cover border border-[#ECE6DD]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-green-600 font-bold text-[12px] mb-0.5">
                      <CheckCircle2 size={16} />
                      <span>Transfer receipt attached successfully</span>
                    </div>
                    <p className="text-[10px] text-[#777777]">Image will be reviewed and order confirmed</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveReceipt}
                  className="flex items-center gap-1 text-[11px] font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors border border-red-100"
                >
                  <Trash2 size={14} />
                  <span>Remove image</span>
                </button>
              </div>
            )}

            {errors.transferReceipt && (
              <p className="text-red-500 text-[11px] mt-2 font-medium flex items-center gap-1">
                <AlertCircle size={14} /> {errors.transferReceipt.message}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Cash on Delivery Notice */}
      {selectedMethod === "cod" && (
        <div className="bg-[#FAF7F2] border border-[#ECE6DD] rounded-2xl p-5 flex items-start gap-3">
          <Banknote className="text-[#C89A3D] mt-0.5 shrink-0" size={20} />
          <div>
            <p className="text-[12px] font-bold text-[#2C2C2C]">Cash on Delivery (COD)</p>
            <p className="text-[11px] text-[#777777] leading-relaxed mt-0.5">
              You will pay in cash to the delivery courier upon arrival.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
