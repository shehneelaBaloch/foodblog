'use client';

import {
  BadgeCheck,
  Wallet,
  ClipboardList,
  ChevronRight,
  TrendingUp,
  PiggyBank,
  HandCoins,
  Users,
  ReceiptText,
  ListChecks,
  FileText,
} from 'lucide-react';

type StatRowProps = {
  label: string;
  value: string | number;
  showRs?: boolean;
};
const StatRow = ({ label, value, showRs }: StatRowProps) => (
  <div className="flex items-center justify-between py-3 border-b border-white/10 last:border-b-0">
    <span className="text-white/85">{label}</span>
    <div className="flex items-center gap-2 font-semibold">
      {showRs && <span className="text-white/70">Rs</span>}
      <span className="text-white">{value}</span>
      <ChevronRight size={18} className="text-white/30" />
    </div>
  </div>
);

type RowLinkProps = {
  icon: JSX.Element;
  label: string;
  href?: string;
};
const RowLink = ({ icon, label, href = '#' }: RowLinkProps) => (
  <a
    href={href}
    className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition"
  >
    <div className="flex items-center gap-3">
      {icon}
      <span className="font-medium">{label}</span>
    </div>
    <ChevronRight size={18} className="text-white/40" />
  </a>
);

export default function MemberCentrePage() {
  const userId = '3463941861';
  const level = 'standard';
  const entryTime = '27/11/2024 (UTC+5)';
  const creditScore = 108;
  const balance = '2,992.92';
  const totalProfit = '26,933.00';
  const pending = '2,390.00';

  return (
    // 🔥 Background updated only here
    <main className="min-h-screen w-full bg-gradient-to-b from-purple-800 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="px-5 pt-10 pb-6">
        <h1 className="text-center text-xl font-semibold mb-4">Member Centre</h1>

        <div className="rounded-2xl bg-white/10 p-4 border border-white/15">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center">
              <BadgeCheck className="text-white" size={20} />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-wide">{userId}</span>
                <span className="px-2 py-0.5 rounded-full text-xs bg-yellow-400/90 text-black font-bold">
                  {level}
                </span>
              </div>
              <p className="text-white/70 text-xs mt-1">Welcome, Dear {level} Member</p>
            </div>
          </div>

          {/* Summary Card */}
          <div className="mt-4 rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-sm text-white/80 mb-2 flex items-center justify-between">
              <span>Entry Time</span>
              <span className="font-medium text-white">{entryTime}</span>
            </div>

            <div className="rounded-xl bg-white/5 p-3">
              <StatRow label="Credit Score" value={creditScore} />
              <StatRow label="Account Balance" value={balance} showRs />
              <StatRow label="Total Profit" value={totalProfit} showRs />
              <StatRow label="Pending Commission" value={pending} showRs />
            </div>
          </div>
        </div>
      </header>

      {/* Menu Links */}
      <section className="px-5 mt-6 space-y-3 pb-28">
        <RowLink
          icon={<TrendingUp size={20} className="text-sky-300" />}
          label="My Financial Management"
          href="/finance"
        />
        <RowLink
          icon={<Users size={20} className="text-emerald-300" />}
          label="Invite Friends"
          href="/invite"
        />
        <RowLink
          icon={<ReceiptText size={20} className="text-amber-300" />}
          label="Top up Records"
          href="/records/topup"
        />
        <RowLink
          icon={<ListChecks size={20} className="text-indigo-300" />}
          label="Withdraw Records"
          href="/records/withdraw"
        />
        <RowLink
          icon={<FileText size={20} className="text-pink-300" />}
          label="Detailed Bill"
          href="/billing"
        />
      </section>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 inset-x-0 bg-[#0B1438]/90 backdrop-blur border-t border-white/10">
        <div className="grid grid-cols-5 text-center py-2 text-xs">
          <a href="/" className="flex flex-col items-center gap-1 text-white/70 hover:text-white">
            <HandCoins size={18} />
            <span>Home</span>
          </a>
          <a href="/tasks" className="flex flex-col items-center gap-1 text-white/70 hover:text-white">
            <ClipboardList size={18} />
            <span>Task</span>
          </a>
          <a href="/level" className="flex flex-col items-center gap-1 text-white/70 hover:text-white">
            <PiggyBank size={18} />
            <span>Level</span>
          </a>
          <a href="/fund" className="flex flex-col items-center gap-1 text-white/70 hover:text-white">
            <Wallet size={18} />
            <span>Fund</span>
          </a>
          <a href="/me" className="flex flex-col items-center gap-1 text-white font-semibold">
            <BadgeCheck size={18} />
            <span>Mine</span>
          </a>
        </div>
      </nav>
    </main>
  );
}
