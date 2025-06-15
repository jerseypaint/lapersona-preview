import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative h-96 md:h-[600px] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40"></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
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
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 text-lg transform hover:scale-105 transition-all duration-200"
            >
              Explore Collections
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-3 text-lg transform hover:scale-105 transition-all duration-200"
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