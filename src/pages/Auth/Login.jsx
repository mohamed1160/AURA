import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Mail, Lock, Apple } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import authBg from '../../assets/images/signin-bg.jpg';
import mobileAuthBg from '../../assets/images/mobile-auth-bg.jpg';
import scarabIcon from '../../assets/images/scarab_icon.png';

// Define the validation schema locally
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading: authLoading, isAuthenticated, error: authError } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the redirect path from location state or default to home
  const from = location.state?.from?.pathname || '/';

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, authLoading, navigate, from]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      const success = await login(data.email, data.password);
      if (success) {
        navigate(from, { replace: true });
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const isSubmittingForm = isSubmitting || authLoading;

  return (
    <div className="min-h-screen relative font-[family-name:var(--font-sans)] flex flex-col justify-center items-center pt-24 pb-12 overflow-y-auto">
      
      {/* Responsive Background Images */}
      {/* Mobile Background */}
      <div 
        className="absolute inset-0 bg-[length:100%_100%] bg-center bg-no-repeat md:hidden z-0"
        style={{ backgroundImage: `url(${mobileAuthBg})` }}
      />
      {/* Desktop Background */}
      <div 
        className="absolute top-16 bottom-0 left-0 right-0 bg-cover bg-[position:10%_top] bg-no-repeat hidden md:block z-0"
        style={{ backgroundImage: `url(${authBg})` }}
      />

      {/* Light White Overlay */}
      <div className="absolute inset-0 bg-white/15 z-0 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-white/10 z-0 pointer-events-none"></div>

      {/* Container holding the responsive layout */}
      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-center relative z-10 h-full">
        
        {/* Left Side: Visual & Typography (55% on desktop, hidden on mobile) */}
        <div className="hidden md:flex w-full md:w-[55%] flex-col items-center justify-center px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <h1 className="font-[family-name:var(--font-serif)] text-5xl xl:text-[3.25rem] leading-[1.1] text-white mb-6 tracking-wide drop-shadow-md">
              ANCIENT SOUL.<br />MODERN AURA.
            </h1>
            
            <div className="flex items-center gap-4 mb-6 w-64 opacity-90">
              <div className="h-px bg-white/60 flex-1"></div>
              <img src={scarabIcon} alt="Scarab" className="h-5 w-auto object-contain brightness-0 invert opacity-90 drop-shadow-md" />
              <div className="h-px bg-white/60 flex-1"></div>
            </div>

            <p className="text-white/90 font-medium tracking-wide text-sm xl:text-base leading-relaxed max-w-sm drop-shadow-sm">
              Inspired by the timeless legacy of Egypt.<br />Designed for the modern you.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Sign In Panel (45% on desktop, 100% on mobile) */}
        <div className="w-full md:w-[45%] flex items-center justify-center px-4 md:px-12 py-4 md:py-8 lg:pr-24">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="w-[92%] sm:w-full max-w-[420px] mx-auto bg-[#FAF7F2] max-md:bg-[#FAF7F2]/30 max-md:backdrop-blur-2xl p-6 md:p-8 rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] border border-white/50"
          >
            <div className="text-center mb-6 flex flex-col items-center">
              <img src={scarabIcon} alt="Scarab" className="h-10 w-auto object-contain mb-4" style={{ filter: 'brightness(0) saturate(100%) invert(65%) sepia(21%) saturate(1476%) hue-rotate(5deg) brightness(96%) contrast(86%) drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }} />
              
              <h2 className="font-[family-name:var(--font-serif)] text-3xl max-md:text-2xl text-[#2C2C2C] mb-1">Welcome Back</h2>
              <p className="text-[13px] text-[#777777] font-medium tracking-wide">Sign in to your AURA account</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              
              {/* Global Auth Error */}
              {authError && (
                <div className="p-2.5 bg-red-50 text-red-600 text-xs font-medium rounded-lg border border-red-100 text-center">
                  {authError}
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-[11px] font-bold text-[#2C2C2C] mb-1.5 tracking-wide">
                  Email Address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0]" />
                  <input
                    type="email"
                    {...register('email')}
                    className={`w-full min-h-[48px] h-12 pl-10 pr-4 rounded-xl border bg-white focus:bg-white focus:outline-none focus:ring-1 transition-all text-[13px] text-[#2C2C2C] placeholder:text-[#A0A0A0] ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : 'border-[#E5E0D8] focus:border-[#C89A3D] focus:ring-[#C89A3D]'
                    }`}
                    placeholder="Enter your email"
                  />
                </div>
                {errors.email && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.email.message}</p>}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-[11px] font-bold text-[#2C2C2C] mb-1.5 tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className={`w-full min-h-[48px] h-12 pl-10 pr-10 rounded-xl border bg-white focus:bg-white focus:outline-none focus:ring-1 transition-all text-[13px] text-[#2C2C2C] placeholder:text-[#A0A0A0] ${
                      errors.password ? 'border-red-400 focus:ring-red-400' : 'border-[#E5E0D8] focus:border-[#C89A3D] focus:ring-[#C89A3D]'
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A0A0] hover:text-[#2C2C2C] transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-[10px] text-red-500 font-medium">{errors.password.message}</p>}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-0.5 max-md:gap-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative w-4 h-4 rounded-[4px] border border-[#D4C4A0] flex items-center justify-center bg-white transition-colors group-hover:border-[#C89A3D]">
                    <input type="checkbox" className="peer absolute opacity-0 cursor-pointer w-full h-full" />
                    <svg className="w-2.5 h-2.5 text-[#C89A3D] opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-[11px] text-[#5A5A5A] font-medium whitespace-nowrap">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-[11px] text-[#C89A3D] font-semibold hover:text-[#9A762E] transition-colors whitespace-nowrap">
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmittingForm}
                className="w-full min-h-[48px] h-12 mt-2 bg-gradient-to-r from-[#C89A3D] to-[#D4B062] hover:opacity-90 text-white text-[11px] font-bold tracking-widest uppercase rounded-xl transition-all shadow-[0_4px_12px_rgba(200,154,61,0.2)] disabled:opacity-70 flex justify-center items-center gap-2"
              >
                {isSubmittingForm ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> SIGNING IN...
                  </>
                ) : (
                  <>
                    SIGN IN
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </>
                )}
              </button>

              {/* OR Divider */}
              <div className="flex items-center justify-center py-2.5">
                <div className="flex-1 border-t border-[#E5E0D8] opacity-50"></div>
                <span className="px-3 text-[9px] tracking-widest uppercase text-[#C89A3D] font-bold">OR</span>
                <div className="flex-1 border-t border-[#E5E0D8] opacity-50"></div>
              </div>

              {/* OAuth Buttons */}
              <div className="flex flex-col gap-3">
                <button type="button" className="w-full min-h-[48px] h-12 bg-white hover:bg-gray-50 border border-[#E5E0D8] rounded-xl flex items-center justify-center gap-2.5 text-[11px] font-semibold text-[#2C2C2C] shadow-sm transition-colors">
                  <svg width="15" height="15" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>
                <button type="button" className="w-full min-h-[48px] h-12 bg-white hover:bg-gray-50 border border-[#E5E0D8] rounded-xl flex items-center justify-center gap-2.5 text-[11px] font-semibold text-[#2C2C2C] shadow-sm transition-colors">
                  <Apple size={16} /> Continue with Apple
                </button>
              </div>

            </form>
            
            {/* Create Account Link */}
            <div className="mt-6 text-center text-[11px] text-[#5A5A5A]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#C89A3D] font-bold hover:text-[#9A762E] transition-colors underline underline-offset-4 decoration-[#C89A3D]/30 hover:decoration-[#C89A3D]">
                Create Account
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
