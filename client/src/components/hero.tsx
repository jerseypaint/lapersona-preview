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
        console.log('Video can play');
        setVideoLoaded(true);
        video.play().catch((error) => {
          console.error('Video play failed:', error);
          setVideoError(true);
        });
      };
      
      const handleError = (event) => {
        console.error('Video error:', event);
        setVideoError(true);
      };

      const handleLoadStart = () => {
        console.log('Video load started');
      };

      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('error', handleError);
      video.addEventListener('loadstart', handleLoadStart);
      
      // Force load
      video.load();
      
      return () => {
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('error', handleError);
        video.removeEventListener('loadstart', handleLoadStart);
      };
    }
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
        controls={false}
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ 
          opacity: videoLoaded && !videoError ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}
      >
        <source src="https://ipfs.pixura.io/ipfs/QmTwFz1ejaRmgQCru1erGzNBSzAkVJmSo6RyD9Y1pxaa6G/CrossingOver.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Fallback image */}
      <img
        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200"
        alt="Luxury fashion background"
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ 
          opacity: videoError || !videoLoaded ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}
      />
      
      {/* Debug indicator */}
      <div className="absolute top-4 right-4 z-50 bg-black text-white p-3 rounded-lg text-sm border border-white/20">
        <div>Video Status: {videoLoaded ? '✓ Loaded' : '⏳ Loading...'}</div>
        <div>Error: {videoError ? '❌ Failed' : '✓ OK'}</div>
        <div>Opacity: {videoLoaded && !videoError ? '100%' : '0%'}</div>
      </div>
      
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
