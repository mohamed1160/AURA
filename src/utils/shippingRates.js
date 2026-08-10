export const FREE_SHIPPING_LIMIT = 2000;

export const GOVERNORATE_RATES = {
  "Cairo": { rate: 60 },
  "Giza": { rate: 60 },
  "Qalyubia": { rate: 65 },
  "Alexandria": { rate: 75 },
  "Beheira": { rate: 75 },
  "Dakahlia": { rate: 75 },
  "Damietta": { rate: 75 },
  "Gharbia": { rate: 75 },
  "Monufia": { rate: 75 },
  "Sharqia": { rate: 75 },
  "Kafr El Sheikh": { rate: 75 },
  "Ismailia": { rate: 85 },
  "Port Said": { rate: 85 },
  "Suez": { rate: 85 },
  "Faiyum": { rate: 90 },
  "Beni Suef": { rate: 90 },
  "Minya": { rate: 95 },
  "Asyut": { rate: 95 },
  "Sohag": { rate: 100 },
  "Qena": { rate: 105 },
  "Luxor": { rate: 110 },
  "Aswan": { rate: 115 },
  "Red Sea": { rate: 120 },
  "New Valley": { rate: 125 },
  "Matrouh": { rate: 125 },
  "North Sinai": { rate: 130 },
  "South Sinai": { rate: 130 },
  "Outside Egypt": { rate: 350 },
};

export const getGovernorateRate = (governorateName) => {
  if (!governorateName) return 60; // Default rate if none selected
  const gov = GOVERNORATE_RATES[governorateName];
  return gov ? gov.rate : 60;
};

export const calculateShippingFee = (governorateName, subtotal = 0, shippingMethod = "standard") => {
  const baseRate = getGovernorateRate(governorateName);
  const premiumExtra = shippingMethod === "premium" ? 100 : 0;
  const totalBaseRate = baseRate + premiumExtra;

  if (subtotal >= FREE_SHIPPING_LIMIT) {
    return {
      fee: premiumExtra,
      originalFee: totalBaseRate,
      baseRate,
      premiumExtra,
      isFree: true,
      remainingForFree: 0,
      limit: FREE_SHIPPING_LIMIT,
    };
  }

  return {
    fee: totalBaseRate,
    originalFee: totalBaseRate,
    baseRate,
    premiumExtra,
    isFree: false,
    remainingForFree: FREE_SHIPPING_LIMIT - subtotal,
    limit: FREE_SHIPPING_LIMIT,
  };
};
