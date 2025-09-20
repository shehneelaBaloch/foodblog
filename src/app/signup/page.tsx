'use client';

import { useState } from 'react';
import { Lock, User, Phone, UserPlus } from 'lucide-react';

export default function SignupPage() {
  const [form, setForm] = useState({ phone: '', name: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setError('');
    alert(
      `Signup Attempt\nPhone: ${form.phone}\nName: ${form.name}\nPassword: ${form.password}`
    );
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center px-6
                 bg-gradient-to-b from-[#0B0F1F] to-black"
    >
      <div
        className="w-full max-w-md rounded-2xl shadow-2xl text-white
                   border border-[rgba(147,149,211,0.25)]
                   bg-[rgba(255,255,255,0.06)] backdrop-blur-md p-8"
      >
        {/* Title */}
        <h1
          className="text-3xl font-bold mb-2 text-center
                     bg-gradient-to-r from-[#9395D3] to-white bg-clip-text text-transparent"
        >
          Create Account
        </h1>
        <p className="text-center text-sm text-white/60 mb-8">
          Sign up with your details to get started.
        </p>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Phone */}
          <div>
            <label className="block text-xs uppercase tracking-wide text-white/60 mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2" size={16} />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="03xx-xxxxxxx"
                autoComplete="tel"
                className="w-full pl-10 pr-3 py-3 rounded-lg
                           bg-[#0E1428]/70 border border-white/10
                           focus:outline-none focus:ring-2 focus:ring-[#9395D3]/60
                           placeholder-white/40"
              />
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-xs uppercase tracking-wide text-white/60 mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2" size={16} />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                autoComplete="name"
                className="w-full pl-10 pr-3 py-3 rounded-lg
                           bg-[#0E1428]/70 border border-white/10
                           focus:outline-none focus:ring-2 focus:ring-[#9395D3]/60
                           placeholder-white/40"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs uppercase tracking-wide text-white/60 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={16} />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                autoComplete="new-password"
                className="w-full pl-10 pr-3 py-3 rounded-lg
                           bg-[#0E1428]/70 border border-white/10
                           focus:outline-none focus:ring-2 focus:ring-[#9395D3]/60
                           placeholder-white/40"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs uppercase tracking-wide text-white/60 mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2" size={16} />
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
                autoComplete="new-password"
                className="w-full pl-10 pr-3 py-3 rounded-lg
                           bg-[#0E1428]/70 border border-white/10
                           focus:outline-none focus:ring-2 focus:ring-[#9395D3]/60
                           placeholder-white/40"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm font-medium">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold shadow-lg
                       bg-gradient-to-r from-[#9395D3] to-[#7A7DDF]
                       hover:opacity-95 transition"
          >
            <span className="inline-flex items-center gap-2">
              <UserPlus size={18} /> Sign Up
            </span>
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-white/40">or</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        {/* Link to login */}
        <p className="text-sm text-center text-white/70">
          Already have an account?{' '}
          <a
            href="/login"
            className="font-medium underline decoration-[#9395D3]/60 underline-offset-4
                       hover:text-white hover:decoration-white/80 transition"
          >
            Login
          </a>
        </p>
      </div>
    </main>
  );
}
