import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative h-96 md:h-[600px] overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200"
      >
        <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        <source src="/attached_assets/asset%2Fe65e1bb40aab843c85f321d399f01b5be7da2ea5d1e727f9775eb192dace9328_1750011009663.mp4" type="video/mp4" />
        <source src="https://ipfs.pixura.io/ipfs/QmTwFz1ejaRmgQCru1erGzNBSzAkVJmSo6RyD9Y1pxaa6G/CrossingOver.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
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
