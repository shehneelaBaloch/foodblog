'use client';

import { useState } from 'react';
import {
  Wallet,
  Phone,
  Hash,
  CircleDollarSign,
  ArrowLeft,
  CreditCard,
} from 'lucide-react';

export default function RechargePage() {
  const plans = [
    {
      id: 1,
      title: "Basic Plan",
      investment: 4000,
      returns: "Earn up to 5000 after 7 days",
      profit: "+25% Profit",
      color: "from-green-400 to-emerald-600",
    },
    {
      id: 2,
      title: "Standard Plan",
      investment: 6000,
      returns: "Earn up to 8000 after 15 days",
      profit: "+33% Profit",
      color: "from-blue-400 to-indigo-600",
    },
    {
      id: 3,
      title: "Premium Plan",
      investment: 12000,
      returns: "Earn up to 16000 after 30 days",
      profit: "+35% Profit",
      color: "from-purple-400 to-fuchsia-600",
    },
  ];

  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const accounts = {
    easypaisa: { name: "Ali Khan", number: "0345-1234567" },
    jazzcash: { name: "Ahmed Raza", number: "0300-9876543" },
    nayapay: { name: "Sara Malik", number: "0321-5556677" },
  };

  const [form, setForm] = useState({
    account: "",
    txnId: "",
    amount: "",
    userPhone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `Recharge Request Submitted!\nPlan: ${selectedPlan?.title}\nAccount: ${form.account}\nAmount: ${form.amount}\nUser Phone: ${form.userPhone}\nTransaction ID: ${form.txnId}`
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex flex-col items-center py-16 px-6">
      {!selectedPlan ? (
        <>
          {/* Title */}
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            🚀 Recharge & Earn
          </h1>
          <p className="text-lg text-gray-300 mb-12">
            Choose a plan and start growing your money today!
          </p>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-3 gap-10 w-full max-w-6xl">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="relative bg-white/10 border border-purple-400/30 text-white rounded-2xl shadow-2xl hover:scale-105 transition-transform p-8 flex flex-col items-center text-center"
              >
                {/* Profit Badge */}
                <span
                  className={`absolute top-4 right-4 bg-gradient-to-r ${plan.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}
                >
                  {plan.profit}
                </span>

                {/* Title */}
                <h2 className="text-2xl font-bold mb-4">{plan.title}</h2>

                {/* Investment */}
                <p className="text-3xl font-extrabold mb-2 text-yellow-400">
                  💰 {plan.investment} PKR
                </p>

                {/* Returns */}
                <p className="text-lg mb-8 text-gray-200">{plan.returns}</p>

                {/* CTA Button */}
                <button
                  onClick={() => setSelectedPlan(plan)}
                  className={`mt-auto bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3 px-6 rounded-xl w-full transition-all shadow-lg flex items-center justify-center gap-2`}
                >
                  <Wallet size={18} /> Recharge Now
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white/10 border border-purple-400/40 text-white p-8 rounded-2xl shadow-2xl w-full max-w-3xl">
          {/* Back */}
          <button
            onClick={() => setSelectedPlan(null)}
            className="flex items-center gap-2 text-sm mb-6 text-purple-300 hover:text-white"
          >
            <ArrowLeft size={16} /> Back to Plans
          </button>

          <h2 className="text-3xl font-bold mb-6 text-yellow-300 flex items-center gap-2">
            <Wallet size={28} /> Recharge for {selectedPlan.title}
          </h2>

          {/* Account Info */}
          <div className="mb-8 bg-black/30 p-5 rounded-lg border border-purple-500/30">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CreditCard size={22} /> Our Accounts
            </h3>
            <ul className="space-y-3 text-gray-200">
              <li>
                <strong>Easypaisa:</strong> {accounts.easypaisa.name} –{" "}
                {accounts.easypaisa.number}
              </li>
              <li>
                <strong>JazzCash:</strong> {accounts.jazzcash.name} –{" "}
                {accounts.jazzcash.number}
              </li>
              <li>
                <strong>NayaPay:</strong> {accounts.nayapay.name} –{" "}
                {accounts.nayapay.number}
              </li>
            </ul>
          </div>

          {/* User Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-black/40 p-6 rounded-xl border border-gray-700"
          >
            {/* Account */}
            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <CreditCard size={16} /> Select Account
              </label>
              <select
                value={form.account}
                onChange={(e) => setForm({ ...form, account: e.target.value })}
                required
                className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
              >
                <option value="">-- Choose --</option>
                <option value="easypaisa">Easypaisa</option>
                <option value="jazzcash">JazzCash</option>
                <option value="nayapay">NayaPay</option>
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <CircleDollarSign size={16} /> Amount (PKR)
              </label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
                placeholder="Enter amount sent"
                className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
              />
            </div>

            {/* User Phone */}
            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <Phone size={16} /> Your Phone Number
              </label>
              <input
                type="tel"
                value={form.userPhone}
                onChange={(e) =>
                  setForm({ ...form, userPhone: e.target.value })
                }
                required
                placeholder="03xx-xxxxxxx"
                className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
              />
            </div>

            {/* Transaction ID */}
            <div>
              <label className="block text-sm mb-2 flex items-center gap-2">
                <Hash size={16} /> Transaction ID
              </label>
              <input
                type="text"
                value={form.txnId}
                onChange={(e) => setForm({ ...form, txnId: e.target.value })}
                required
                placeholder="Enter your transaction ID"
                className="w-full bg-black/60 border border-gray-600 rounded-lg p-3 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-white shadow-lg hover:opacity-90 flex items-center justify-center gap-2"
            >
              ✅ Submit Recharge Request
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
