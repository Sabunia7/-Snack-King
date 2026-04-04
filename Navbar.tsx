import { Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Snack King Mexican food spread with tamales, smoothies, and esquites"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-full px-4 py-2 mb-6">
          <span className="text-yellow-400 text-lg">★★★★★</span>
          <span className="text-white font-medium text-sm">4.9 Rated by Locals · Las Vegas</span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-4">
          Fresh Local Mexican<br />
          <span className="text-secondary">Snacks & Smoothies</span>
        </h1>

        <p className="text-white/80 text-lg md:text-xl mb-8 max-w-xl mx-auto">
          Authentic tamales, mangonadas, esquites & more — made fresh daily on Maryland Parkway.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg">
            <a href="tel:+17023030380">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm">
            <a href="#menu">View Menu</a>
          </Button>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce text-white/60 hover:text-white transition-colors">
        <ChevronDown className="h-8 w-8" />
      </a>
    </section>
  );
};

export default Hero;
