/* ═══════════════════════════════════════════════════════════════
   AURA Admin — Mock Data Generator
   Realistic Egyptian-context data for dashboard development.
   Replace with real API calls when backend is ready.
   ═══════════════════════════════════════════════════════════════ */

// ── Helpers ──
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[rand(0, arr.length - 1)];
const uuid = () => 'ORD-' + Math.random().toString(36).substr(2, 8).toUpperCase();
const dateAgo = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

// ── Name Pools ──
const firstNames = [
  'Ahmed', 'Mohamed', 'Omar', 'Youssef', 'Ali', 'Hassan', 'Khaled', 'Mahmoud',
  'Karim', 'Tarek', 'Nour', 'Fatma', 'Sara', 'Mariam', 'Dina', 'Hana',
  'Yasmin', 'Layla', 'Rana', 'Amira', 'Salma', 'Farida', 'Malak', 'Jana',
];
const lastNames = [
  'El-Sayed', 'Ibrahim', 'Hassan', 'Mostafa', 'Ali', 'Abdel-Rahman',
  'El-Din', 'Farouk', 'Nasser', 'Samir', 'Tawfik', 'Mansour',
  'El-Masry', 'Soliman', 'Ragab', 'Hamdy', 'Gamal', 'Shaker',
];

const governorates = [
  { name: 'Cairo', shippingCost: 40 },
  { name: 'Giza', shippingCost: 40 },
  { name: 'Alexandria', shippingCost: 55 },
  { name: 'Dakahlia', shippingCost: 60 },
  { name: 'Sharqia', shippingCost: 60 },
  { name: 'Gharbia', shippingCost: 65 },
  { name: 'Qalyubia', shippingCost: 45 },
  { name: 'Beheira', shippingCost: 65 },
  { name: 'Monufia', shippingCost: 60 },
  { name: 'Minya', shippingCost: 75 },
  { name: 'Fayoum', shippingCost: 70 },
  { name: 'Beni Suef', shippingCost: 70 },
  { name: 'Assiut', shippingCost: 80 },
  { name: 'Sohag', shippingCost: 80 },
  { name: 'Qena', shippingCost: 85 },
  { name: 'Luxor', shippingCost: 85 },
  { name: 'Aswan', shippingCost: 90 },
  { name: 'Red Sea', shippingCost: 80 },
  { name: 'Ismailia', shippingCost: 55 },
  { name: 'Suez', shippingCost: 55 },
  { name: 'Port Said', shippingCost: 55 },
  { name: 'Damietta', shippingCost: 60 },
  { name: 'Kafr El-Sheikh', shippingCost: 65 },
  { name: 'Matruh', shippingCost: 90 },
  { name: 'North Sinai', shippingCost: 95 },
  { name: 'South Sinai', shippingCost: 95 },
  { name: 'New Valley', shippingCost: 100 },
];

const productNames = [
  'AURA Signature Tee', 'AURA Oversized Classic', 'AURA Premium Hoodie',
  'AURA Gold Edition Tee', 'AURA Dark Knight Hoodie', 'AURA Minimalist Polo',
  'AURA Urban Joggers', 'AURA Luxury Bomber', 'AURA Heritage Crewneck',
  'AURA Streetwear Cap', 'AURA Monogram Belt', 'AURA Leather Wallet',
  'AURA Essential Shorts', 'AURA Vintage Jacket', 'AURA Relaxed Fit Tee',
  'AURA Embroidered Hoodie', 'AURA Graphic Sweatshirt', 'AURA Washed Denim',
  'AURA Track Pants', 'AURA Cargo Shorts',
];

// ── Categories ──
const categories = [
  {
    id: 'CAT-001',
    name: 'Ancient',
    slug: 'ancient',
    icon: '🏺',
    image: null,
    description: 'Pharaonic & heritage-inspired pieces',
    productsCount: 0,
    subcategoriesCount: 3,
    status: 'Active',
    order: 1,
  },
  {
    id: 'CAT-002',
    name: 'Polo',
    slug: 'polo',
    icon: '👕',
    image: null,
    description: 'Premium quality polo shirts',
    productsCount: 0,
    subcategoriesCount: 2,
    status: 'Active',
    order: 2,
  },
  {
    id: 'CAT-003',
    name: 'Modern',
    slug: 'modern',
    icon: '🧥',
    image: null,
    description: 'Contemporary streetwear essentials',
    productsCount: 0,
    subcategoriesCount: 4,
    status: 'Active',
    order: 3,
  },
];

const paymentMethods = ['Instapay', 'Vodafone Cash', 'Cash on Delivery'];
const paymentStatuses = ['Paid', 'Pending', 'Failed', 'Refunded'];
const shippingStatuses = ['Preparing', 'Shipped', 'In Transit', 'Delivered', 'Returned'];
const orderStatuses = ['New', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const colors = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1A1A1A' },
  { name: 'Gold', hex: '#B8924A' },
  { name: 'Beige', hex: '#D4C4A0' },
  { name: 'Navy', hex: '#1E293B' },
  { name: 'Grey', hex: '#6B7280' },
];

// ── Generate Customers ──
export const generateCustomers = (count = 50) => {
  const customers = [];
  for (let i = 1; i <= count; i++) {
    const first = pick(firstNames);
    const last = pick(lastNames);
    const regDays = rand(1, 365);
    customers.push({
      id: `CUS-${String(i).padStart(4, '0')}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase().replace(/[^a-z]/g, '')}${i}@gmail.com`,
      phone: `+201${rand(0, 2)}${String(rand(10000000, 99999999))}`,
      avatar: null,
      registeredAt: dateAgo(regDays),
      ordersCount: rand(0, 25),
      totalPurchases: rand(0, 15000),
      lastLogin: dateAgo(rand(0, 30)),
      status: i % 8 === 0 ? 'Blocked' : 'Active',
    });
  }
  return customers;
};

// ── Generate Products ──
export const generateProducts = (count = 20) => {
  const products = [];
  for (let i = 1; i <= count; i++) {
    const price = rand(150, 850);
    const hasDiscount = i % 4 === 0;
    const discount = hasDiscount ? rand(10, 40) : 0;
    const stock = i % 8 === 0 ? 0 : i % 6 === 0 ? rand(1, 4) : rand(5, 100);
    products.push({
      id: `PRD-${String(i).padStart(4, '0')}`,
      name: productNames[(i - 1) % productNames.length],
      sku: `AURA-${String(i).padStart(5, '0')}`,
      category: pick(categories).name,
      price,
      discount,
      finalPrice: hasDiscount ? Math.round(price * (1 - discount / 100)) : price,
      stock,
      sizes: sizes.slice(0, rand(2, 5)),
      colors: colors.slice(0, rand(1, 4)),
      images: [
        `https://placehold.co/400x400/2b2416/d99a3f?text=${encodeURIComponent(productNames[(i - 1) % productNames.length])}`,
      ],
      image: `https://placehold.co/400x400/2b2416/d99a3f?text=${encodeURIComponent(productNames[(i - 1) % productNames.length])}`,
      primaryImage: 0,
      description: `Premium quality ${productNames[(i - 1) % productNames.length]} from the AURA collection. Crafted with attention to detail and comfort.`,
      visible: i % 12 !== 0,
      createdAt: dateAgo(rand(1, 180)),
      soldCount: rand(0, 200),
    });
  }
  // Keep each category's productsCount in sync with what was actually generated
  categories.forEach((c) => {
    c.productsCount = products.filter((p) => p.category === c.name).length;
  });
  return products;
};

// ── Generate Orders ──
export const generateOrders = (count = 100, customers, products) => {
  const orders = [];
  for (let i = 1; i <= count; i++) {
    const customer = pick(customers);
    const itemCount = rand(1, 4);
    const items = [];
    let subtotal = 0;
    for (let j = 0; j < itemCount; j++) {
      const product = pick(products);
      const qty = rand(1, 3);
      items.push({
        productId: product.id,
        name: product.name,
        price: product.finalPrice,
        quantity: qty,
        size: pick(product.sizes),
        color: pick(product.colors).name,
      });
      subtotal += product.finalPrice * qty;
    }
    const gov = pick(governorates);
    const shipping = gov.shippingCost;
    const daysAgo = rand(0, 60);
    const paymentMethod = pick(paymentMethods);
    const isPending = i <= 15;

    orders.push({
      id: `ORD-${String(1000 + i)}`,
      customer: { id: customer.id, name: customer.name, email: customer.email, phone: customer.phone },
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      paymentMethod,
      paymentStatus: isPending ? 'Pending' : pick(['Paid', 'Paid', 'Paid', 'Failed']),
      shippingStatus: isPending ? 'Waiting' : pick(shippingStatuses),
      orderStatus: isPending ? 'New' : pick(orderStatuses),
      address: {
        street: `${rand(1, 200)} ${pick(['El-Tahrir', 'Ramses', 'Nile', 'Salah Salem', 'Abbas El-Akkad'])} St.`,
        city: gov.name,
        governorate: gov.name,
      },
      transferImage: isPending ? '/placeholder-transfer.jpg' : null,
      transferTime: isPending ? dateAgo(rand(0, 2)) : null,
      referenceNumber: isPending ? `REF${rand(100000, 999999)}` : null,
      promoCode: i % 7 === 0 ? 'AURA20' : null,
      promoDiscount: i % 7 === 0 ? 0.2 * subtotal : 0,
      notes: i % 10 === 0 ? 'Please gift wrap this order' : '',
      createdAt: dateAgo(daysAgo),
      updatedAt: dateAgo(Math.max(0, daysAgo - rand(0, 3))),
    });
  }
  return orders;
};

// ── Generate Reviews ──
export const generateReviews = (count = 25, customers, products) => {
  const statuses = ['Pending', 'Approved', 'Approved', 'Approved', 'Rejected'];
  const reviewTexts = [
    'Amazing quality! The fabric feels premium and the fit is perfect.',
    'Good product but shipping took a bit longer than expected.',
    'Absolutely love it! Will definitely order again.',
    'The color is slightly different from the photo but still looks great.',
    'Best hoodie I\'ve ever owned. Super comfortable.',
    'Great value for the price. Highly recommend AURA.',
    'Size runs a bit large, consider ordering one size down.',
    'Perfect gift for my brother. He loved it!',
    'The stitching quality is excellent. Very impressed.',
    'Decent product. Nothing exceptional but good enough.',
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `REV-${String(i + 1).padStart(4, '0')}`,
    customer: pick(customers),
    product: pick(products),
    rating: rand(3, 5),
    text: pick(reviewTexts),
    status: pick(statuses),
    createdAt: dateAgo(rand(0, 90)),
  }));
};

// ── Generate Promo Codes ──
export const generatePromoCodes = () => [
  {
    id: 'promo-1',
    code: 'AURA10',
    description: '10% off on all products',
    tag: 'Summer Sale',
    type: 'percentage',
    value: 10,
    minPurchase: 500,
    usageLimit: 100,
    usedCount: 45,
    startDate: '2024-05-01',
    endDate: '2024-05-31',
    active: true,
    badgeColor: 'purple',
  },
  {
    id: 'promo-2',
    code: 'AURA20',
    description: '20% off on orders over 1000',
    tag: 'Special Offer',
    type: 'percentage',
    value: 20,
    minPurchase: 1000,
    usageLimit: 50,
    usedCount: 32,
    startDate: '2024-05-10',
    endDate: '2024-06-10',
    active: true,
    badgeColor: 'purple',
  },
  {
    id: 'promo-3',
    code: 'WELCOME15',
    description: '15% off for new customers',
    tag: 'Welcome Deal',
    type: 'percentage',
    value: 15,
    minPurchase: 300,
    usageLimit: 200,
    usedCount: 68,
    startDate: '2024-04-20',
    endDate: '2024-06-20',
    active: true,
    badgeColor: 'blue',
  },
  {
    id: 'promo-4',
    code: 'FREESHIP',
    description: 'Free shipping on all orders',
    tag: 'Free Shipping',
    type: 'freeship',
    value: 0,
    minPurchase: 0,
    usageLimit: 500,
    usedCount: 120,
    startDate: '2024-05-01',
    endDate: '2024-06-30',
    active: true,
    badgeColor: 'cyan',
  },
  {
    id: 'promo-5',
    code: 'AURA50',
    description: '50 EGP off on orders over 500',
    tag: 'Flat Discount',
    type: 'fixed',
    value: 50,
    minPurchase: 500,
    usageLimit: 50,
    usedCount: 23,
    startDate: '2024-05-05',
    endDate: '2024-05-25',
    active: true,
    badgeColor: 'orange',
  },
  {
    id: 'promo-6',
    code: 'RAMADAN25',
    description: '25% off Ramadan Special',
    tag: 'Ramadan Offer',
    type: 'percentage',
    value: 25,
    minPurchase: 800,
    usageLimit: 250,
    usedCount: 250,
    startDate: '2024-03-01',
    endDate: '2024-03-31',
    active: false,
    badgeColor: 'amber',
  },
  {
    id: 'promo-7',
    code: 'EID30',
    description: '30% off Eid Collection',
    tag: 'Eid Special',
    type: 'percentage',
    value: 30,
    minPurchase: 1200,
    usageLimit: 180,
    usedCount: 180,
    startDate: '2024-04-05',
    endDate: '2024-04-15',
    active: false,
    badgeColor: 'red',
  },
  {
    id: 'promo-8',
    code: 'OLD10',
    description: 'Old customers 10% off',
    tag: 'Loyalty Offer',
    type: 'percentage',
    value: 10,
    minPurchase: 400,
    usageLimit: 100,
    usedCount: 10,
    startDate: '2024-02-01',
    endDate: '2024-02-28',
    active: false,
    badgeColor: 'grey',
  },
];

// ── Generate Banners ──
export const generateBanners = () => [
  { id: 'ban-1', title: 'New Summer Collection', subtitle: 'Discover elegance redefined', link: '/collections/summer', position: 'hero', image: null, active: true, order: 1 },
  { id: 'ban-2', title: 'Up to 40% Off', subtitle: 'Limited time offer on select items', link: '/shop?sale=true', position: 'hero', image: null, active: true, order: 2 },
  { id: 'ban-3', title: 'Free Shipping', subtitle: 'On orders above EGP 500', link: '/shipping-delivery', position: 'promo', image: null, active: true, order: 3 },
  { id: 'ban-4', title: 'New Arrivals', subtitle: 'Fresh drops every week', link: '/new-arrivals', position: 'hero', image: null, active: false, order: 4 },
  { id: 'ban-5', title: 'Accessories Collection', subtitle: 'Complete your look', link: '/shop/accessories', position: 'promo', image: null, active: true, order: 5 },
];

// ── Generate Chart Data ──
export const generateSalesLast7Days = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day) => ({
    day,
    sales: rand(2000, 12000),
    orders: rand(5, 30),
  }));
};

export const generateSalesLastMonth = () => {
  const data = [];
  for (let i = 30; i >= 1; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sales: rand(1000, 15000),
      orders: rand(3, 40),
    });
  }
  return data;
};

export const generateTopSellingProducts = (products) => {
  return [...products]
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, 8)
    .map((p) => ({ name: p.name.replace('AURA ', ''), sold: p.soldCount, revenue: p.soldCount * p.finalPrice }));
};

export const generateTopCustomers = (customers) => {
  return [...customers]
    .sort((a, b) => b.totalPurchases - a.totalPurchases)
    .slice(0, 8)
    .map((c) => ({ name: c.name, orders: c.ordersCount, spent: c.totalPurchases }));
};

// ── Store Settings ──
export const defaultSettings = {
  store: {
    name: 'AURA',
    description: 'Premium Egyptian Streetwear Brand',
    email: 'contact@aura-eg.com',
    phone: '+20 100 123 4567',
    logo: null,
  },
  payment: {
    instapayNumber: '01001234567',
    qrCode: null,
  },
  social: {
    facebook: 'https://facebook.com/auraegypt',
    instagram: 'https://instagram.com/aura.eg',
    twitter: '',
    tiktok: 'https://tiktok.com/@aura.eg',
  },
  policies: {
    returnPolicy: 'Items can be returned within 14 days of delivery in their original condition with tags attached. Exchange is available for size issues within 7 days.',
    termsConditions: 'By using AURA services, you agree to our terms of service...',
  },
  shipping: {
    defaultCost: 50,
    freeShippingThreshold: 500,
    governorates,
  },
};

// ── Notifications ──
export const generateNotifications = () => [
  { id: 1, title: 'New Order', message: 'Order #ORD-1015 received from Ahmed El-Sayed', type: 'order', read: false, time: dateAgo(0) },
  { id: 2, title: 'Payment Received', message: 'Payment confirmed for order #ORD-1012', type: 'payment', read: false, time: dateAgo(0) },
  { id: 3, title: 'Low Stock Alert', message: 'AURA Premium Hoodie — only 2 left', type: 'inventory', read: false, time: dateAgo(1) },
  { id: 4, title: 'New Review', message: '5-star review on AURA Signature Tee', type: 'review', read: true, time: dateAgo(1) },
  { id: 5, title: 'New Customer', message: 'Salma Mansour just registered', type: 'customer', read: true, time: dateAgo(2) },
  { id: 6, title: 'Promo Expiring', message: 'SUMMER30 expires in 3 days', type: 'promo', read: true, time: dateAgo(3) },
];

// ── Initialize All Data ──
let _data = null;
export const getAdminData = () => {
  if (_data) return _data;
  const customers = generateCustomers(50);
  const products = generateProducts(20);
  const orders = generateOrders(100, customers, products);
  const reviews = generateReviews(25, customers, products);
  const promoCodes = generatePromoCodes();
  const banners = generateBanners();
  const salesLast7Days = generateSalesLast7Days();
  const salesLastMonth = generateSalesLastMonth();
  const topSellingProducts = generateTopSellingProducts(products);
  const topCustomers = generateTopCustomers(customers);
  const notifications = generateNotifications();
  const settings = defaultSettings;

  // Dashboard stats
  const stats = {
    totalSales: orders.filter(o => o.paymentStatus === 'Paid').reduce((s, o) => s + o.total, 0),
    totalProfit: Math.round(orders.filter(o => o.paymentStatus === 'Paid').reduce((s, o) => s + o.total, 0) * 0.35),
    ordersCount: orders.length,
    customersCount: customers.length,
    productsCount: products.length,
    newOrders: orders.filter(o => o.orderStatus === 'New').length,
    pendingReview: orders.filter(o => o.paymentStatus === 'Pending').length,
    outOfStock: products.filter(p => p.stock === 0).length,
  };

  _data = {
    customers, products, orders, reviews, promoCodes, banners,
    salesLast7Days, salesLastMonth, topSellingProducts, topCustomers,
    notifications, settings, stats, categories, governorates,
  };
  return _data;
};

// Reset (useful for testing)
export const resetAdminData = () => { _data = null; };