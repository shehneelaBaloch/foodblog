'use client';

import { useState } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Login Attempt\nEmail: ${form.email}\nPassword: ${form.password}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center px-6">
      <div className="bg-white/10 border border-purple-400/30 text-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center text-yellow-300 flex items-center justify-center gap-2">
          <LogIn size={26} /> Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm mb-2 flex items-center gap-2">
              <Mail size={16} /> Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-2 flex items-center gap-2">
              <Lock size={16} /> Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-white shadow-lg hover:opacity-90 flex items-center justify-center gap-2"
          >
            <LogIn size={18} /> Login
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-300">
          Don’t have an account?{' '}
          <a href="/signup" className="text-yellow-400 hover:text-white">
            Sign up
          </a>
        </p>
      </div>
    </main>
  );
}
