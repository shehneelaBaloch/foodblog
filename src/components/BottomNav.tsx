'use client';

import Link from 'next/link';
import { Home, ClipboardList, BarChart3, User } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t shadow-sm">
      <div className="flex justify-around items-center py-2">
        <Link href="/" className="flex flex-col items-center text-orange-500">
          <Home className="w-6 h-6" />
          <span className="text-sm">Home</span>
        </Link>
        <Link href="/task" className="flex flex-col items-center text-blue-600">
          <ClipboardList className="w-6 h-6" />
          <span className="text-sm">Tasks</span>
        </Link>
       
        <Link href="/earning" className="flex flex-col items-center text-blue-600">
          <BarChart3 className="w-6 h-6" />
          <span className="text-sm">LEVEL</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center text-blue-600">
          <User className="w-6 h-6" />
          <span className="text-sm">My</span>
        </Link>
      </div>
    </nav>
  );
}
