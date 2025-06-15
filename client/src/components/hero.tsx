import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      console.log('Video ref not found');
      return;
    }

    console.log('Setting up video event listeners');
    console.log('Video src:', video.src);

    // Test if the video URL is accessible
    fetch('/video/crossing-over.mp4', { method: 'HEAD' })
      .then(response => {
        console.log('Video URL test response:', response.status, response.headers.get('content-type'));
        if (!response.ok) {
          console.error('Video URL not accessible:', response.status);
          setVideoError(true);
        }
      })
      .catch(error => {
        console.error('Video URL fetch failed:', error);
        setVideoError(true);
      });

    const handleLoadStart = () => {
      console.log('Video load started');
    };

    const handleLoadedMetadata = () => {
      console.log('Video metadata loaded');
    };

    const handleLoadedData = () => {
      console.log('Video data loaded successfully');
      setVideoLoaded(true);
      video.play().catch((error) => {
        console.error('Video autoplay failed:', error);
        setVideoError(true);
      });
    };

    const handleError = (e: Event) => {
      console.error('Video loading error:', e);
      const videoElement = e.target as HTMLVideoElement;
      console.error('Video error details:', videoElement?.error);
      console.error('Video network state:', videoElement?.networkState);
      console.error('Video ready state:', videoElement?.readyState);
      setVideoError(true);
    };

    const handleCanPlay = () => {
      console.log('Video can play');
      setVideoLoaded(true);
    };

    const handleProgress = () => {
      console.log('Video loading progress');
    };

    video.addEventListener('loadstart', handleLoadStart);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('progress', handleProgress);

    // Force load
    console.log('Forcing video load');
    video.load();

    return () => {
      video.removeEventListener('loadstart', handleLoadStart);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('progress', handleProgress);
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
        style={{ 
          opacity: videoLoaded && !videoError ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}
      >
        <source src="/video/crossing-over.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Fallback background when video not loaded */}
      {(!videoLoaded || videoError) && (
        <div className="absolute inset-0 w-full h-full z-0 crossing-over-bg"></div>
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
