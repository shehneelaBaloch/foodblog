'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function EarningPage() {
  const [activePlan, setActivePlan] = useState('BASIC PLAN');

  const handleSlideChange = (swiper: any) => {
    if (swiper.activeIndex === 0) setActivePlan('BASIC PLAN');
    else if (swiper.activeIndex === 1) setActivePlan('STANDARD PLAN');
    else if (swiper.activeIndex === 2) setActivePlan('PREMIUM PLAN');
    else if (swiper.activeIndex === 3) setActivePlan('Silver Plan');
  };

  // SVG Logos for each plan (kept as-is)
  const logos: Record<string, JSX.Element> = {
    'BASIC PLAN': (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-6 h-6 mr-2 text-orange-400"
        fill="currentColor"
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    'STANDARD PLAN': (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-6 h-6 mr-2 text-blue-400"
        fill="currentColor"
      >
        <rect x="4" y="4" width="16" height="16" rx="4" />
      </svg>
    ),
    'PREMIUM PLAN': (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-6 h-6 mr-2 text-purple-400"
        fill="currentColor"
      >
        <path d="M12 2L15 9H22L17 14L19 22L12 18L5 22L7 14L2 9H9L12 2Z" />
      </svg>
    ),
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-6 bg-gradient-to-b from-orange-950 to-black text-white">
      {/* Dynamic Title with SVG logo */}
      <h1
        className={`flex items-center justify-center gap-2 text-3xl font-extrabold mb-6 bg-clip-text text-transparent drop-shadow-lg
        ${activePlan === 'BASIC PLAN'
            ? 'bg-gradient-to-r from-orange-400 to-red-500'
            : activePlan === 'STANDARD PLAN'
            ? 'bg-gradient-to-r from-blue-400 to-indigo-500'
            : 'bg-gradient-to-r from-purple-400 to-fuchsia-500'}`}
      >
        {logos[activePlan]} {activePlan}
      </h1>

      {/* Swiper */}
      <div className="relative w-full max-w-sm">
        <Swiper
          slidesPerView={1}
          centeredSlides
          modules={[Navigation]}
          navigation={{ nextEl: '.next-btn', prevEl: '.prev-btn' }}
          className="w-full"
          onSlideChange={handleSlideChange}
        >
          {/* ===== Basic Plan ===== */}
          <SwiperSlide>
            <div className="relative w-full bg-gradient-to-br from-[#1B0E09] to-[#0A0504] border border-orange-400/40 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-red-600 py-3 text-center text-black font-bold text-base">
                Security Deposit: <span className="text-lg">Rs. 4100</span>
              </div>
              <div className="p-4 space-y-4">
                {/* medal logo + heading */}
                <h2 className="text-xl font-bold text-center text-white/90 flex items-center justify-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-orange-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2a5 5 0 00-5 5 5 5 0 004 4.9V22l1-.6 1 .6v-10.1A5 5 0 0017 7a5 5 0 00-5-5zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
                  </svg>
                  Joining Conditions
                </h2>
                <ul className="space-y-2 text-left text-sm font-medium">
                  <li className="bg-white/10 p-2 rounded-md">✅ Deposit Rs. 4100 as security</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Daily income: 130 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Monthly income: 3900 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Annual income: 47450 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Contract validity: 1 year</li>
                </ul>
                <button className="w-full py-2 rounded-lg font-bold text-sm shadow-lg bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90">
                  🛒 Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Standard Plan ===== */}
          <SwiperSlide>
            <div className="relative w-full bg-gradient-to-br from-[#0A0F2E] to-[#050B1A] border border-blue-400/40 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 py-3 text-center text-white font-bold text-base">
                Security Deposit: <span className="text-lg">Rs. 11500</span>
              </div>
              <div className="p-4 space-y-4">
                {/* shield logo + heading */}
                <h2 className="text-xl font-bold text-center text-white/90 flex items-center justify-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-blue-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2l8 3v6c0 5-3.4 9.7-8 11-4.6-1.3-8-6-8-11V5l8-3z"/>
                  </svg>
                  Joining Conditions
                </h2>
                <ul className="space-y-2 text-left text-sm font-medium">
                  <li className="bg-white/10 p-2 rounded-md">✅ Deposit Rs. 11500 as security</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Daily income: 370 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Monthly income: 11000 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Annual income: 135050 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Contract validity: 1 year</li>
                </ul>
                <button className="w-full py-2 rounded-lg font-bold text-sm shadow-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90">
                  🛒 Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Premium Plan ===== */}
          <SwiperSlide>
            <div className="relative w-full bg-gradient-to-br from-[#1A002B] to-[#0D0017] border border-purple-400/40 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-fuchsia-600 py-3 text-center text-white font-bold text-base">
                Security Deposit: <span className="text-lg">Rs. 33000</span>
              </div>
              <div className="p-4 space-y-4">
                {/* crown logo + heading */}
                <h2 className="text-xl font-bold text-center text-white/90 flex items-center justify-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-purple-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M5 17l-2-9 5 4 4-6 4 6 5-4-2 9H5zm0 2h14v2H5v-2z"/>
                  </svg>
                  Joining Conditions
                </h2>
                <ul className="space-y-2 text-left text-sm font-medium">
                  <li className="bg-white/10 p-2 rounded-md">✅ Deposit Rs. 33000 as security</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Daily income: 1080 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Monthly income: 32400 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Annual income: 394200 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Contract validity: 1 year</li>
                </ul>
                <button className="w-full py-2 rounded-lg font-bold text-sm shadow-lg bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:opacity-90">
                  🛒 Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>

          {/* ===== Extra GOLD Plan (kept same structure, just add a distinct logo) ===== */}
          <SwiperSlide>
            <div className="relative w-full bg-gradient-to-br from-gray-500 to-black border border-gray-400/40 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-gray-400 to-gray-700 py-3 text-center text-white font-bold text-base">
                Security Deposit: <span className="text-lg">Rs. 45000</span>
              </div>
              <div className="p-4 space-y-4">
                {/* diamond logo + heading */}
                <h2 className="text-xl font-bold text-center text-white/90 flex items-center justify-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-gray-300"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2l6 6-6 14L6 8l6-6zm-4 6h8l-4 9-4-9z"/>
                  </svg>
                  Joining Conditions
                </h2>
                <ul className="space-y-2 text-left text-sm font-medium">
                  <li className="bg-white/10 p-2 rounded-md">✅ Deposit Rs. 45000 as security</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Daily income: 1500 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Monthly income: 39000 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Annual income: 547500 Rs</li>
                  <li className="bg-white/10 p-2 rounded-md">✅ Contract validity: 1 year</li>
                </ul>
                <button className="w-full py-2 rounded-lg font-bold text-sm shadow-lg bg-gradient-to-r from-gray-400 to-gray-700 hover:opacity-90">
                  🛒 Buy Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Arrows */}
        <button className="prev-btn absolute -left-14 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/40 p-3 rounded-full shadow-md">
          <ChevronLeft size={20} />
        </button>
        <button className="next-btn absolute -right-14 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/40 p-3 rounded-full shadow-md">
          <ChevronRight size={20} />
        </button>
      </div>
    </main>
  );
}
