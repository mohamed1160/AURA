import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';

export default function Wishlist() {
  return (
    <div className="min-h-[70vh] pt-32 pb-16 px-4 max-w-7xl mx-auto flex flex-col items-center justify-center text-center font-[family-name:var(--font-sans)]">
      <div className="w-16 h-16 bg-[#FAF7F2] rounded-full flex items-center justify-center mb-6 text-[#C89A3D]">
        <Heart size={32} />
      </div>
      <h1 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl text-[#2C2C2C] mb-3">
        Your Wishlist
      </h1>
      <p className="text-[#777777] max-w-md mb-8 text-sm leading-relaxed">
        Save items you love here to easily find and purchase them later.
      </p>
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#2C2C2C] hover:bg-[#C89A3D] text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-md"
      >
        <ShoppingBag size={16} />
        Explore Shop
      </Link>
    </div>
  );
}
