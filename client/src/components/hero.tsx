import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleCanPlay = () => {
        setVideoLoaded(true);
        video.play().catch(() => setVideoError(true));
      };
      
      const handleError = () => {
        setVideoError(true);
      };

      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('error', handleError);
      
      return () => {
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('error', handleError);
      };
    }
  }, []);

  return (
    <section className="relative h-96 md:h-[600px] overflow-hidden bg-black">
      {/* Background Video */}
      {!videoError && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover z-0"
          style={{ opacity: videoLoaded ? 1 : 0 }}
        >
          <source src="https://ipfs.pixura.io/ipfs/QmTwFz1ejaRmgQCru1erGzNBSzAkVJmSo6RyD9Y1pxaa6G/CrossingOver.mp4" type="video/mp4" />
        </video>
      )}
      
      {/* Fallback image */}
      <img
        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200"
        alt="Luxury fashion background"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ opacity: (videoError || !videoLoaded) ? 1 : 0 }}
      />
      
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
