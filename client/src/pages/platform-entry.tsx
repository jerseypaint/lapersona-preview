import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';
import videoBackground from "@assets/AdobeStock_429063991 (1)_1750538581884.mov";

export default function PlatformEntry() {
  const [, setLocation] = useLocation();
  const [isEntering, setIsEntering] = useState(false);

  const handleEnter = () => {
    setIsEntering(true);
    setTimeout(() => {
      setLocation('/');
    }, 1000);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      >
        <source src={videoBackground} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        {/* PERSONA Title */}
        <div className="mb-16">
          <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-black text-white tracking-[0.25em] relative transform" style={{ fontFamily: 'Bebas Neue, Arial Black, sans-serif' }}>
            <span className="bg-gradient-to-b from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
              PERSONA
            </span>
            <div className="absolute inset-0 text-white opacity-20 blur-sm scale-105">
              PERSONA
            </div>
            <div className="absolute inset-0 text-black opacity-30 blur-lg scale-110 translate-x-2 translate-y-2">
              PERSONA
            </div>
          </h1>
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent mt-4"></div>
          <p className="text-white text-xl md:text-2xl lg:text-3xl font-light tracking-[0.5em] mt-6 uppercase opacity-90" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Fashion Authority Platform
          </p>
        </div>

        {/* Enter Button */}
        <Button
          onClick={handleEnter}
          disabled={isEntering}
          className="group relative px-16 py-6 text-2xl font-bold bg-transparent border-4 border-white text-white hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-widest"
          style={{ fontFamily: 'Oswald, sans-serif' }}
        >
          <span className={`transition-opacity duration-300 ${isEntering ? 'opacity-0' : 'opacity-100'}`}>
            {isEntering ? 'ENTERING...' : 'ENTER'}
          </span>
          {isEntering && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </Button>

        {/* Subtitle */}
        <p className="text-white/80 text-sm md:text-base font-light tracking-wide mt-8 max-w-2xl">
          The Ultimate Fashion Marketplace • Creator Monetization • Celebrity Analysis • Editorial Authority
        </p>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent"></div>
    </div>
  );
}