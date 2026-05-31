import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { authApi } from '../api/auth.api';
import { useAuth } from '../context/AuthContext';
import { loginSchema, LoginFormValues } from '../utils/authSchema';
import { getApiErrorMessage } from '../utils/apiError';

const FEATURES = [
  {
    icon: '📊',
    title: 'Real-time dashboard',
    desc: 'Live case counts, overdue alerts, and completion trends at a glance.',
  },
  {
    icon: '🔒',
    title: 'Secure & role-based',
    desc: 'JWT auth with refresh tokens. Your data stays yours — always.',
  },
  {
    icon: '🔔',
    title: 'Smart notifications',
    desc: 'Instant toasts for every action — create, update, or delete.',
  },
];

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormValues) => {
    setApiError('');
    try {
      const result = await authApi.login(data);
      login(result.accessToken, result.refreshToken, result.user);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = getApiErrorMessage(err, 'Login failed. Please try again.');
      setApiError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">

      {/* ── Left brand panel ── */}
      <div className="relative hidden lg:flex lg:w-[42%] flex-col bg-[#0C2D5A] overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/[0.07]" />
        <div className="absolute top-16 right-16 w-48 h-48 rounded-full border border-white/[0.07]" />
        <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full border border-white/[0.07]" />
        <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full border border-white/[0.07]" />

        <div className="relative z-10 flex flex-col h-full p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#185FA5] rounded-lg flex items-center justify-center text-white text-lg font-medium flex-shrink-0">
              🦷
            </div>
            <div>
              <div className="text-white text-[15px] font-medium leading-tight">DentalLab Pro</div>
              <div className="text-white/50 text-[11px]">Case Management Platform</div>
            </div>
          </div>

          {/* Headline */}
          <div className="flex-1 flex flex-col justify-center py-10">
            <span className="inline-flex items-center gap-1.5 bg-[#5DCAA5]/15 text-[#5DCAA5] text-[11px] font-medium px-3 py-1 rounded-full w-fit mb-4">
              ✓ Trusted by 500+ labs
            </span>
            <h1 className="text-white text-[26px] font-medium leading-snug mb-4">
              Manage every case<br />
              with <span className="text-[#5DCAA5]">precision & speed</span>
            </h1>
            <p className="text-white/55 text-[13px] leading-relaxed mb-8 max-w-xs">
              The all-in-one platform built for dental laboratories. Track cases from intake to delivery, stay ahead of deadlines, and never miss an overdue order.
            </p>

            <div className="flex flex-col gap-4">
              {FEATURES.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/[0.08] rounded-lg flex items-center justify-center text-base flex-shrink-0 mt-0.5">
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-white text-[13px] font-medium">{f.title}</div>
                    <div className="text-white/45 text-[12px] leading-relaxed mt-0.5">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-white/70 text-[12px] leading-relaxed italic mb-3">
              "DentalLab Pro cut our case tracking time in half. The overdue alerts alone saved us three clients."
            </p>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex flex-col bg-white min-h-screen">
        {/* Mobile logo bar */}
        <div className="lg:hidden flex items-center gap-3 px-6 py-4 bg-[#0C2D5A]">
          <div className="w-8 h-8 bg-[#185FA5] rounded-lg flex items-center justify-center text-white text-base">
            🦷
          </div>
          <div>
            <div className="text-white text-[14px] font-medium">DentalLab Pro</div>
            <div className="text-white/50 text-[11px]">Case Management Platform</div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-sm">

            <div className="mb-7">
              <h2 className="text-[22px] font-medium text-gray-900 mb-1.5">Welcome back</h2>
              <p className="text-[13px] text-gray-500 leading-relaxed">
                Sign in to your DentalLab account to continue managing your cases.
              </p>
            </div>

            {/* Error alert */}
            {apiError && (
              <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-[13px] text-red-700">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[12px] font-medium text-gray-600 mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[15px]">✉</span>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="you@dentallab.com"
                    autoComplete="email"
                    className={`w-full pl-9 pr-4 py-2.5 text-[13px] rounded-lg border bg-white text-gray-900 placeholder-gray-400 outline-none transition
                      focus:border-[#185FA5] focus:ring-2 focus:ring-[#185FA5]/10
                      ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-[11px] text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-[12px] font-medium text-gray-600 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[15px]">🔒</span>
                  <input
                    {...register('password')}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className={`w-full pl-9 pr-10 py-2.5 text-[13px] rounded-lg border bg-white text-gray-900 placeholder-gray-400 outline-none transition
                      focus:border-[#185FA5] focus:ring-2 focus:ring-[#185FA5]/10
                      ${errors.password ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-[13px] hover:text-gray-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? '🙈' : '👁'}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-[11px] text-red-500">{errors.password.message}</p>
                )}
              </div>

              {/* Remember me + Forgot */}
              {/* <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5 accent-[#0C2D5A] rounded" />
                  <span className="text-[12px] text-gray-500">Remember me for 30 days</span>
                </label>
                <button type="button" className="text-[12px] text-[#185FA5] font-medium hover:underline">
                  Forgot password?
                </button>
              </div> */}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#0C2D5A] hover:bg-[#185FA5] text-white text-[14px] font-medium rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                ) : ''}
                {isSubmitting ? 'Signing in…' : 'Sign in'}
              </button>
            </form>

            

            {/* Register link */}
            <p className="text-center mt-5 text-[12px] text-gray-500">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#185FA5] font-medium hover:underline">
                Create Account
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-center gap-5 pb-5">
          {['Privacy Policy', 'Terms of Service', 'Support'].map((l) => (
            <button key={l} type="button" className="text-[11px] text-gray-400 hover:text-gray-500 transition">
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
