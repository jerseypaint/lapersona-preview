import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => {
      setVideoLoaded(true);
      video.play().catch(() => setVideoError(true));
    };

    const handleError = () => setVideoError(true);

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
    };
  }, []);

  return (
    <section className="relative h-96 md:h-[600px] overflow-hidden bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ opacity: videoLoaded && !videoError ? 1 : 0 }}
      >
        <source src="/video/crossing-over" type="video/mp4" />
      </video>

      {/* Fallback background when video not loaded */}
      {(!videoLoaded || videoError) && (
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200')"
          }}
        />
      )}
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10"></div>
      
      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-start z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-4">
              Discover Your{" "}
              <span className="text-premium-gold">Style</span>
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Shop from 17,000+ premium brands. Compare prices. Find your perfect fit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products?gender=Women">
                <Button
                  size="lg"
                  className="bg-white text-luxury-black hover:bg-gray-100 rounded-full px-8"
                >
                  Shop Women
                </Button>
              </Link>
              <Link href="/products?gender=Men">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-luxury-black rounded-full px-8"
                >
                  Shop Men
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
