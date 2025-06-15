import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setVideoLoaded(true);
      // Force play for autoplay with user interaction fallback
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Autoplay prevented, user interaction required:", error);
        });
      }
    };

    const handleError = (e: Event) => {
      const target = e.target as HTMLVideoElement;
      if (target?.error) {
        console.error("Video error:", target.error.message);
      }
      setVideoError(true);
    };

    const handleLoadedData = () => {
      setVideoLoaded(true);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    // Attempt to load the video
    video.load();

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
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
        <source src="/crossing-over.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Video Error Fallback */}
      {videoError && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40"></div>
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
    </section>
  );
}