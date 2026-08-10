import api from '../api/axios';

export const shippingService = {
  getShippingMethods: async () => {
    return [
      {
        _id: "standard",
        name: "Standard Shipping",
        description: "Standard governorate shipping rate",
        price: 0, // Base governorate price
        estimatedDays: "3 - 5 business days",
        icon: "truck",
        available: true
      },
      {
        _id: "premium",
        name: "Premium Shipping (+100 EGP)",
        description: "Priority fast shipping with express delivery (+100 EGP added to governorate rate)",
        price: 100, // +100 EGP extra
        estimatedDays: "1 - 2 business days",
        icon: "zap",
        available: true
      }
    ];
  },
  saveShippingMethod: async (methodId) => {
    const response = await api.post('/checkout/shipping', { methodId });
    return response.data;
  }
};
