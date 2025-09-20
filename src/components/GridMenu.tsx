'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LuckyDraw from './LuckyDraw';

const menuItems = [
  { title: "Withdraw", icon: "💰" },
  { title: "Recharge", icon: "💳" },
  { title: "Funds", icon: "🪙" },
  { title: "Draw", icon: "🎰" },   // LuckyDraw will open on this one
  { title: "Invite", icon: "🤝" },
  { title: "About", icon: "🏢" },  // navigate to /about
  { title: "Tutorials", icon: "📘" }, // navigate to /tutorials
  { title: "Points Mall", icon: "🛍️" },
];

export default function GridMenu() {
  const [showLuckyDraw, setShowLuckyDraw] = useState(false);
  const router = useRouter();

  const handleClick = (title: string) => {
    if (title === "Draw") {
      setShowLuckyDraw((prev) => !prev); // toggle LuckyDraw
    } else if (title === "About") {
      router.push("/about");
    } else if (title === "Recharge") {
      router.push("/recharge");
    } else if (title === "Withdraw") {
      router.push("/withdraw");
    } else if (title === "Funds") {
      router.push("/funds");
    } else if (title === "Tutorials") {
      router.push("/tutorial");   // 👈 navigate to tutorials page
    }
    // Add more routes here if needed
  };

  return (
    <div>
      {/* Menu Grid */}
      <div className="grid grid-cols-4 gap-6 p-6 bg-white rounded-lg shadow">
        {menuItems.map((item) => (
          <button
            key={item.title}
            onClick={() => handleClick(item.title)}
            className="flex flex-col items-center text-center hover:scale-105 transition"
          >
            <span className="text-3xl">{item.icon}</span>
            <span className="mt-2 text-sm font-medium text-gray-700">
              {item.title}
            </span>
          </button>
        ))}
      </div>

      {/* LuckyDraw only shows when Draw clicked */}
      {showLuckyDraw && (
        <div className="mt-6">
          <LuckyDraw />
        </div>
      )}
    </div>
  );
}
