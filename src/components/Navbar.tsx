'use client';

import Link from 'next/link';
import { Home, ListChecks, BarChart3, User } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 5);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-shadow ${
        scrolled ? 'shadow-md bg-white/90 backdrop-blur-md' : 'bg-white'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          EarnX
        </Link>

        {/* Nav Links */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600">
            <Home className="w-5 h-5" />
            <span>Home</span>
          </Link>

          <Link href="/tasks" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600">
            <ListChecks className="w-5 h-5" />
            <span>Tasks</span>
          </Link>

          <Link href="/level" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600">
            <BarChart3 className="w-5 h-5" />
            <span>Level</span>
          </Link>

          <Link href="/me" className="flex items-center gap-2 text-gray-700 hover:text-indigo-600">
            <User className="w-5 h-5" />
            <span>Me</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
