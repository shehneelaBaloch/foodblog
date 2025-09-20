'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, BadgeDollarSign, Coins, XCircle, Triangle } from 'lucide-react';

// PKR prizes with proper icons
const prizes = [
  { label: "₨10", icon: <BadgeDollarSign className="w-6 h-6 text-green-600" /> },
  { label: "₨5", icon: <Coins className="w-6 h-6 text-yellow-600" /> },
  { label: "₨2", icon: <Coins className="w-6 h-6 text-blue-600" /> },
  { label: "Empty", icon: <XCircle className="w-6 h-6 text-red-500" /> },
  { label: "₨10", icon: <BadgeDollarSign className="w-6 h-6 text-green-600" /> },
  { label: "₨5", icon: <Coins className="w-6 h-6 text-yellow-600" /> },
  { label: "₨2", icon: <Coins className="w-6 h-6 text-blue-600" /> },
  { label: "Empty", icon: <XCircle className="w-6 h-6 text-red-500" /> },
];

export default function LuckyDraw() {
  const [spinning, setSpinning] = useState(false);
  const [resultIndex, setResultIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    setSpinning(true);
    setResultIndex(null);

    // Pick random prize
    const randomIndex = Math.floor(Math.random() * prizes.length);

    // Spin rotations (4 full turns + landing spot)
    const totalRotations = 360 * 4 + (360 / prizes.length) * randomIndex;

    setTimeout(() => {
      setResultIndex(randomIndex);
      setSpinning(false);
    }, 4000);

    setRotation(totalRotations);
  };

  return (
    <div className="flex flex-col items-center justify-center mt-8 relative">
      {/* Wheel with Arrow in center */}
      <div className="relative">
        {/* The spinning wheel */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 4, ease: "easeOut" }}
          className="relative w-64 h-64 rounded-full border-[8px] border-yellow-400 shadow-2xl overflow-hidden bg-white"
        >
          {prizes.map((prize, i) => {
            const angle = (360 / prizes.length) * i;
            return (
              <div
                key={i}
                className="absolute w-1/2 h-1/2 origin-bottom-right flex flex-col items-center justify-center"
                style={{
                  transform: `rotate(${angle}deg) translate(100%, 0)`,
                }}
              >
                {prize.icon}
                <span className="text-xs font-semibold">{prize.label}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Center Arrow (Pointer) */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <Triangle className="w-10 h-10 text-red-600 -rotate-90" fill="red" />
        </div>
      </div>

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={spinning}
        className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 disabled:opacity-50"
      >
        {spinning ? "Spinning..." : "Spin the Wheel 🎡"}
      </button>

      {/* Congrats Card */}
      {resultIndex !== null && (
        <div className="mt-6 w-72 p-5 rounded-xl shadow-lg bg-white border border-gray-200 text-center animate-bounce">
          <Gift className="w-10 h-10 mx-auto text-pink-500" />
          <h2 className="text-xl font-bold text-gray-800 mt-2">🎉 Congratulations!</h2>
          <p className="mt-2 text-gray-600">
            You got <span className="font-bold text-green-600">{prizes[resultIndex].label}</span>
          </p>
          <div className="mt-3 flex justify-center">{prizes[resultIndex].icon}</div>
        </div>
      )}
    </div>
  );
}
