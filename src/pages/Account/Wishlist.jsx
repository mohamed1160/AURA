import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useShopStore } from '../../store/useShopStore';

const MOCK_WISHLIST_ITEMS = [
  {
    id: 'WISH-1',
    name: 'AURA Ancient Pharaoh Hoodie',
    category: 'Ancient Collection',
    price: 1250,
    priceFormatted: 'EGP 1,250',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=400&auto=format&fit=crop',
    inStock: true,
  },
  {
    id: 'WISH-2',
    name: 'AURA Scarab Signature Oversized Tee',
    category: 'Modern Streetwear',
    price: 925,
    priceFormatted: 'EGP 925',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop',
    inStock: true,
  },
  {
    id: 'WISH-3',
    name: 'AURA Horus Luxury Cap',
    category: 'Accessories',
    price: 650,
    priceFormatted: 'EGP 650',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=400&auto=format&fit=crop',
    inStock: true,
  },
];

export default function Wishlist() {
  const wishlist = useShopStore((state) => state.wishlist);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const addToCart = useShopStore((state) => state.addToCart);

  const [toastMessage, setToastMessage] = useState(null);

  // Normalize wishlist items
  const items = wishlist.map((item) => {
    if (typeof item === 'object' && item !== null) {
      return {
        id: item.id,
        rawItem: item,
        name: item.name || 'AURA Luxury Item',
        category: item.category || 'Luxury Collection',
        price: item.price || 899,
        priceFormatted: item.priceFormatted || `EGP ${(item.price || 899).toLocaleString()}`,
        image: item.image || item.images?.[0] || 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=400&auto=format&fit=crop',
        inStock: item.stock ? item.stock > 0 : true,
      };
    }
    return {
      id: item,
      rawItem: item,
      name: `AURA Luxury Item #${item}`,
      category: 'Luxury Collection',
      price: 899,
      priceFormatted: 'EGP 899',
      image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=400&auto=format&fit=crop',
      inStock: true,
    };
  });

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRemove = (item) => {
    toggleWishlist(item.rawItem);
    triggerToast(`"${item.name}" removed from wishlist 💔`);
  };

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
    triggerToast(`"${item.name}" added to cart! 🛍️`);
  };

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
          <h2 className="text-xl font-serif font-bold text-gray-900">Wishlist & Favorites</h2>
          <p className="text-xs text-gray-500 mt-0.5">Your saved luxury streetwear items</p>
        </div>

        <span className="text-xs font-bold text-[#C89A3D] bg-[#FAF6EC] px-3 py-1 rounded-full border border-[#C89A3D]/20">
          {items.length} Saved Items
        </span>
      </div>

      {/* Grid of Wishlist Items */}
      {items.length === 0 ? (
        <div className="p-12 text-center bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center justify-center gap-3">
          <Heart size={36} className="text-gray-300" />
          <p className="text-sm font-bold text-gray-700">Your Wishlist is Empty</p>
          <p className="text-xs text-gray-400 max-w-sm">
            Save items you love by tapping the heart icon while browsing our shop.
          </p>
          <Link
            to="/shop"
            className="mt-2 px-6 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors"
          >
            Browse Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <button
                  type="button"
                  onClick={() => handleRemove(item)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs text-rose-500 flex items-center justify-center shadow-md hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                  title="Remove from Wishlist"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <div className="p-4 flex flex-col gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C89A3D] block">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-gray-900 text-xs mt-0.5 line-clamp-1">{item.name}</h3>
                  <span className="text-sm font-extrabold text-gray-900 block mt-1">{item.priceFormatted}</span>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="w-full py-2.5 px-4 bg-[#C89A3D] hover:bg-[#b58832] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <ShoppingBag size={14} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
