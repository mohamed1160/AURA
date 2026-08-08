import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../../store/useAuthStore';
import { authService } from '../../api/auth';
import { Loader2 } from 'lucide-react';

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phone: z.string().min(5, 'Phone number is required'),
  // Email updating might require separate verification, but included here for UI
  email: z.string().email('Invalid email address'),
});

export default function Profile() {
  const { user } = useAuthStore();
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
      email: user?.email || '',
    }
  });

  const onSubmit = async (data) => {
    setStatus('loading');
    setMessage('');
    try {
      await authService.updateProfile(data);
      setStatus('success');
      setMessage('Profile updated successfully.');
      // Ideally we refresh user data here
    } catch (err) {
      setStatus('error');
      setMessage('Failed to update profile. Please try again.');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-serif font-bold text-[#2C2C2C] mb-6">Profile Information</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl">
        {message && (
          <div className={`p-4 rounded-xl text-sm border ${status === 'success' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-[#2C2C2C] tracking-wider uppercase mb-2">First Name</label>
            <input
              type="text"
              {...register('firstName')}
              className={`w-full h-12 px-4 rounded-xl border bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 transition-colors ${errors.firstName ? 'border-red-500 focus:ring-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D] focus:ring-[#C89A3D]'}`}
            />
            {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2C2C2C] tracking-wider uppercase mb-2">Last Name</label>
            <input
              type="text"
              {...register('lastName')}
              className={`w-full h-12 px-4 rounded-xl border bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 transition-colors ${errors.lastName ? 'border-red-500 focus:ring-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D] focus:ring-[#C89A3D]'}`}
            />
            {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C2C2C] tracking-wider uppercase mb-2">Email Address</label>
          <input
            type="email"
            {...register('email')}
            className="w-full h-12 px-4 rounded-xl border border-[#ECE6DD] bg-gray-50 text-gray-500 cursor-not-allowed"
            readOnly
            title="Email cannot be changed directly."
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C2C2C] tracking-wider uppercase mb-2">Phone Number</label>
          <input
            type="tel"
            {...register('phone')}
            className={`w-full h-12 px-4 rounded-xl border bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 transition-colors ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-[#ECE6DD] focus:border-[#C89A3D] focus:ring-[#C89A3D]'}`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="h-12 px-8 bg-[#2C2C2C] hover:bg-black text-white text-xs font-bold tracking-widest uppercase rounded-xl transition-colors disabled:opacity-70 flex items-center gap-2"
        >
          {status === 'loading' ? <><Loader2 size={16} className="animate-spin" /> Saving...</> : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
