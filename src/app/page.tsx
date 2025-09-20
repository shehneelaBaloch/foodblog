import Image from "next/image";
import GridMenu from "@/components/GridMenu";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="relative w-full h-64 md:h-80 lg:h-96">
        <Image
          src="/lucky.jpg"
          alt="Exciting Earning Banner"
          fill
          priority
          className="object-cover rounded-b-2xl"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white text-center drop-shadow-xl">
            Start Earning Today 💸
          </h1>
        </div>
      </div>

      {/* Grid Menu */}
      <div className="mt-6 px-4">
        <GridMenu />
      </div>
    </div>
  );
}
