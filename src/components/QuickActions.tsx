'use client';

import Link from "next/link";
import {
  Banknote,          // Withdraw (cash/banknote look)
  CreditCard,        // Recharge
  WalletMinimal,     // Fund
  ListChecks,        // Task
  Building2,         // Company Profile
  BookText           // News Center
} from 'lucide-react';

type Action = {
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  href: string;
};

const actions: Action[] = [
  { title: 'Withdraw',        Icon: Banknote,      href: '/withdraw' },
  { title: 'Recharge',        Icon: CreditCard,    href: '/recharge' },
  { title: 'Fund',            Icon: WalletMinimal, href: '/fund' },
  { title: 'Task',            Icon: ListChecks,    href: '/task' },
  { title: 'Company Profile', Icon: Building2,     href: '/company' },
  { title: 'News Center',     Icon: BookText,      href: '/news' },
];

export default function QuickActions() {
  return (
    <section className="w-full px-4 md:px-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <div className="grid grid-cols-3 gap-y-8 gap-x-6 p-8 md:gap-y-10 md:p-10">
          {actions.map(({ title, Icon, href }) => (
            <Link
              key={title}
              href={href}
              className="flex flex-col items-center justify-center text-center group"
            >
              <span className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-50 ring-1 ring-blue-100 group-hover:ring-blue-200 transition">
                <Icon className="w-10 h-10 md:w-12 md:h-12 text-blue-600" />
              </span>
              <span className="mt-3 text-[15px] md:text-base font-medium text-gray-800">
                {title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
