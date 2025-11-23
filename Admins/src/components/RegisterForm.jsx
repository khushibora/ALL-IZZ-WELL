import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useCreateMyUser } from '../api/MyUserAuth';

// Validation schemas
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

const otpSchema = z.object({
  email: z.string().email('Invalid email address'),
  otp: z.string().length(6, 'OTP must be 6 digits').regex(/^\d+$/, 'OTP must contain only numbers'),
});

export function RegisterForm() {
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');

  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors, isSubmitting: isSubmittingLogin },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: registerOtp,
    handleSubmit: handleSubmitOtp,
    formState: { errors: otpErrors, isSubmitting: isSubmittingOtp },
    setValue,
  } = useForm({
    resolver: zodResolver(otpSchema),
  });

  const {createMyUser,isPending, isError, isSuccess } = useCreateMyUser();

  const onSubmitLogin = async (data) => {
    await createMyUser(data.email, data.password);
    console.log('Registration data:', data);
    
    // Save email and switch to OTP form
    setRegisteredEmail(data.email);
    setValue('email', data.email); // Pre-fill email in OTP form
    setShowOtpForm(true);
    alert('Registration successful! Please verify your email.');
  };

  const onSubmitOtp = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('OTP verification data:', data);
    alert('Email verified successfully!');
  };

  return (
    <>
      {!showOtpForm ? (
        <div className="bg-green-200 rounded-lg p-8 w-full max-w-md">
          <div className="flex items-center justify-center mb-6">
            <Lock className="w-8 h-8 text-green-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800">Register</h2>
          </div>

          <form onSubmit={handleSubmitLogin(onSubmitLogin)} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  {...registerLogin('email')}
                  className={`w-full pl-10 pr-4 py-2 border bg-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none ${
                    loginErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {loginErrors.email && (
                <p className="mt-1 text-sm text-red-600">{loginErrors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  {...registerLogin('password')}
                  className={`w-full pl-10 pr-4 py-2 border bg-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none ${
                    loginErrors.password ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="••••••••"
                />
              </div>
              {loginErrors.password && (
                <p className="mt-1 text-sm text-red-600">{loginErrors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmittingLogin}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmittingLogin ? 'Registering...' : 'Register'}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-green-200 rounded-lg p-8 w-full max-w-md">
          <div className="flex items-center justify-center mb-6">
            <ShieldCheck className="w-8 h-8 text-green-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800">Verify Email</h2>
          </div>

          <form onSubmit={handleSubmitOtp(onSubmitOtp)} className="space-y-5">
            <div>
              <label htmlFor="otp-email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="otp-email"
                  type="email"
                  {...registerOtp('email')}
                  defaultValue={registeredEmail}
                  className={`w-full pl-10 pr-4 py-2 border bg-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none ${
                    otpErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="you@example.com"
                />
              </div>
              {otpErrors.email && (
                <p className="mt-1 text-sm text-red-600">{otpErrors.email.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-1">
                OTP Code
              </label>
              <input
                id="otp"
                type="text"
                maxLength={6}
                {...registerOtp('otp')}
                className={`w-full px-4 py-2 border bg-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-center text-2xl tracking-widest ${
                  otpErrors.otp ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="000000"
              />
              {otpErrors.otp && (
                <p className="mt-1 text-sm text-red-600">{otpErrors.otp.message}</p>
              )}
              <p className="mt-2 text-xs text-gray-500 text-center">
                Enter the 6-digit code sent to your email
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmittingOtp}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmittingOtp ? 'Verifying...' : 'Verify Email'}
            </button>
            
            <button
              type="button"
              onClick={() => setShowOtpForm(false)}
              className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Back to Register
            </button>
          </form>
        </div>
      )}
    </>
  );
}