'use client';

import { useEffect, useState } from 'react';

export default function WithdrawPage() {
  const [form, setForm] = useState({
    method: '',
    accountName: '',
    accountNumber: '',
    iban: '',
    amount: '',
  });

  // Load saved form on mount
  useEffect(() => {
    const saved = localStorage.getItem('withdrawForm');
    if (saved) setForm(JSON.parse(saved));
  }, []);

  // Save whenever form changes
  useEffect(() => {
    localStorage.setItem('withdrawForm', JSON.stringify(form));
  }, [form]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Withdraw request saved!');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 to-black text-white px-6 py-12">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 border border-purple-400/30 p-6 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-yellow-300">Withdraw Funds</h1>

        {/* Withdraw Method */}
        <div className="mb-4">
          <label className="block mb-1 text-sm">Select Method</label>
          <select
            name="method"
            value={form.method}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black/60 border border-gray-600"
            required
          >
            <option value="">-- Choose Method --</option>
            <option value="easypaisa">Easypaisa</option>
            <option value="jazzcash">JazzCash</option>
            <option value="nayapay">NayaPay</option>
            <option value="nayapay">SadaPay</option>

          </select>
        </div>

        {/* Account Name */}
        <div className="mb-4">
          <label className="block mb-1 text-sm">Account Holder Name</label>
          <input
            type="text"
            name="accountName"
            value={form.accountName}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black/60 border border-gray-600"
            required
          />
        </div>

        {/* Account Number */}
        <div className="mb-4">
          <label className="block mb-1 text-sm">Account Number</label>
          <input
            type="text"
            name="accountNumber"
            value={form.accountNumber}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black/60 border border-gray-600"
            required
          />
        </div>

        {/* IBAN (Optional) */}
        <div className="mb-4">
          <label className="block mb-1 text-sm">IBAN (Optional)</label>
          <input
            type="text"
            name="iban"
            value={form.iban}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black/60 border border-gray-600"
            placeholder="e.g. PK00ABCD1234567890"
          />
        </div>

        {/* Amount (fixed options) */}
        <div className="mb-4">
          <label className="block mb-1 text-sm">Select Amount</label>
          <select
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="w-full p-2 rounded bg-black/60 border border-gray-600"
            required
          >
            <option value="">-- Choose Amount --</option>
            <option value="1100">1100 PKR</option>
            <option value="5000">5000 PKR</option>
            <option value="20000">20000 PKR</option>
            <option value="100000">100000 PKR</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-bold text-white hover:opacity-90"
        >
          Submit Withdraw Request
        </button>
      </form>

      {/* Show Saved Information */}
      {form.accountName && (
        <div className="mt-8 bg-white/10 border border-gray-600 p-6 rounded-xl shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4 text-yellow-300">Saved Information</h2>
          <p><strong>Method:</strong> {form.method}</p>
          <p><strong>Account Holder:</strong> {form.accountName}</p>
          <p><strong>Account Number:</strong> {form.accountNumber}</p>
          {form.iban && <p><strong>IBAN:</strong> {form.iban}</p>}
          <p><strong>Amount:</strong> {form.amount} PKR</p>
        </div>
      )}
    </main>
  );
}
