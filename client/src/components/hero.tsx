import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    console.log('Hero video setup starting');

    const handleLoadedData = () => {
      console.log('Hero video: data loaded');
      setVideoLoaded(true);
      video.play().catch((error) => {
        console.error('Hero video autoplay failed:', error);
        setVideoLoaded(true); // Still show as loaded even if autoplay fails
      });
    };

    const handleError = (e: Event) => {
      console.error('Hero video error:', e);
      const videoElement = e.target as HTMLVideoElement;
      if (videoElement?.error) {
        console.error('Video error details:', videoElement.error);
      }
    };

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
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/video/crossing-over.mp4" type="video/mp4" />
      </video>

      {/* Video Loading Overlay */}
      {!videoLoaded && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg font-light">Loading your fashion journey...</p>
          </div>
        </div>
      )}

      {/* Content Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="text-center text-white space-y-6 px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              FashionSense
            </span>
          </h1>
          <p className="text-xl md:text-2xl font-light leading-relaxed opacity-90">
            The world's most advanced AI-powered luxury fashion marketplace
          </p>
          <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Experience revolutionary features: AR try-on, blockchain authentication, 
            smart fabric scanning, and personalized AI styling that surpasses any competitor
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 text-lg"
            >
              Explore Collections
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg"
            >
              Start AI Styling
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
    </section>
  );
}