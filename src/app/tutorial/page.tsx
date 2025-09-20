// app/tutorials/page.tsx
'use client';

import { CreditCard, TrendingUp, Wallet } from 'lucide-react';

export default function TutorialsPage() {
  const steps = [
    {
      id: 1,
      title: "Step 1: Recharge Your Account",
      description:
        "Go to the Recharge section and select a plan (4000, 6000, or 12000). Add funds to your wallet securely.",
      icon: CreditCard,
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: 2,
      title: "Step 2: Start Investing",
      description:
        "Choose your investment plan and let your money work for you. Each plan has fixed duration and profit returns.",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600",
    },
    {
      id: 3,
      title: "Step 3: Earn & Withdraw",
      description:
        "After the plan ends, your earnings (profit + investment) will be credited to your account. Withdraw anytime.",
      icon: Wallet,
      color: "from-purple-500 to-fuchsia-600",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 to-black py-16 px-6 flex flex-col items-center">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
        📘 How to Invest & Earn
      </h1>
      <p className="text-lg text-gray-300 mb-12 max-w-2xl text-center">
        Follow these simple steps to start your journey towards smart earnings.
      </p>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-10 w-full max-w-6xl">
        {steps.map(({ id, title, description, icon: Icon, color }) => (
          <div
            key={id}
            className="bg-white/10 border border-purple-400/30 rounded-2xl shadow-2xl p-8 flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            {/* Icon with Gradient Background */}
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-r ${color} shadow-lg mb-6`}
            >
              <Icon className="text-white w-10 h-10" />
            </div>

            <h2 className="text-xl font-bold text-yellow-300 mb-3">{title}</h2>
            <p className="text-gray-200">{description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
