import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function GlobalBackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide on home page '/' and admin routes
  if (location.pathname === '/' || location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="fixed top-20 left-4 sm:left-6 z-40 animate-fadeIn">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 hover:bg-white text-gray-900 hover:text-black border border-[#C89A3D]/40 shadow-md hover:shadow-xl transition-all cursor-pointer text-xs font-bold backdrop-blur-md hover:scale-105 active:scale-95 group"
        title="Go Back"
      >
        <ArrowLeft size={16} className="text-[#C89A3D] group-hover:-translate-x-0.5 transition-transform" />
        <span>Back</span>
      </button>
    </div>
  );
}
