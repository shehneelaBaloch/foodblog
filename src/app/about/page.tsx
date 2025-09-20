'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-black flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <Image
          src="/certificate.png"   // 👈 put your certificate image in /public/certificate.png
          alt="Task2Treasure Certificate"
          width={1200}
          height={800}
          className="rounded-xl shadow-2xl border-4 border-yellow-400"
        />
      </div>
    </div>
  );
}
