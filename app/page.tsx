import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex flex-col-reverse md:flex-row items-center justify-between px-0 md:px-10 lg:px-32 py-0 md:py-16 md:gap-12 lg:gap-24">
        {/* Left Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left px-8 md:px-0 py-12 md:py-0 max-w-xl">
          <h1 className="text-4xl md:text-6xl lg:text-[80px] font-bold leading-tight md:leading-[1.1] text-gray-950 mb-6 md:mb-12">
            Make <br className="hidden md:block" /> remote work
          </h1>
          
          <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8 md:mb-12 max-w-md">
            Get your team in sync, no matter your location. Streamline processes, 
            create team rituals, and watch productivity soar.
          </p>
          
          <button className="bg-gray-950 text-gray-50 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-transparent hover:text-gray-950 border-2 border-gray-950 transition-all duration-300 mb-12 md:mb-20">
            Learn more
          </button>
          
          {/* Client Logos */}
          <div className="flex items-center justify-between w-full gap-6 md:gap-8 opacity-70">
            <Image src="/images/client-databiz.svg" alt="Databiz" width={114} height={20} />
            <Image src="/images/client-audiophile.svg" alt="Audiophile" width={73} height={36} />
            <Image src="/images/client-meet.svg" alt="Meet" width={90} height={20} />
            <Image src="/images/client-maker.svg" alt="Maker" width={83} height={24} />
          </div>
        </div>

        {/* Right Hero Image */}
        <div className="w-full md:w-1/2 lg:w-[480px]">
          {/* Desktop Hero Image */}
          <div className="hidden md:block">
            <Image 
              src="/images/image-hero-desktop.png" 
              alt="Hero image" 
              width={480} 
              height={640} 
              priority
              className="w-full h-auto object-contain"
            />
          </div>
          {/* Mobile Hero Image */}
          <div className="block md:hidden w-full">
            <Image 
              src="/images/image-hero-mobile.png" 
              alt="Hero image" 
              width={750} 
              height={564} 
              priority
              className="w-full h-auto"
            />
          </div>
        </div>
      </main>
    </div>
  );
}
