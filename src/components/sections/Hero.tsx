import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative px-4 md:px-8 py-16 md:py-28 overflow-hidden">
      {/* Aggressive Background Shapes */}
      <div className="absolute top-0 right-0 w-32 h-64 md:w-48 md:h-96 bg-lavender border-[4px] border-foreground -z-10 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-48 h-32 md:w-72 md:h-48 bg-peach border-[4px] border-foreground -z-10 -translate-x-1/4 translate-y-1/4" />
      <div className="absolute top-1/3 right-1/3 w-16 h-16 md:w-24 md:h-24 bg-mint border-[4px] border-foreground rotate-45 -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-8 h-8 md:w-12 md:h-12 bg-lemon border-[4px] border-foreground -z-10" />

      <div className="max-w-6xl">
        {/* Raw Eyebrow */}
        <div className="inline-block bg-lemon border-[4px] border-foreground px-6 py-3 mb-8 rotate-[-3deg] brutal-shadow-sm">
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em]">
            NEW COLLECTION 2026
          </span>
        </div>

        {/* Massive Brutalist Headline */}
        <h1 className="text-6xl md:text-8xl lg:text-[160px] font-bold uppercase leading-none tracking-tight mb-10">
          <span className="block">Shopify</span>
          <span className="block">
            <span className="bg-mint px-3 md:px-6 inline-block rotate-2 border-[4px] border-foreground brutal-shadow">
              Storefront
            </span>
          </span>
        </h1>

        {/* Raw Description Block */}
        <div className="border-l-[6px] border-foreground pl-6 mb-10 max-w-lg">
          <p className="text-lg md:text-2xl font-mono leading-relaxed">
            <span className="bg-peach px-1">Neo-brutalist Shopify storefront builder</span>
          </p>
        </div>

        {/* Brutal CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="default" size="lg" className="group brutal-shadow hover:brutal-shadow-hover text-lg px-8 py-6" asChild>
            <Link to="/shop">
              Shop Now
              <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="brutal-shadow-sm hover:brutal-shadow text-lg px-8 py-6" asChild>
            <Link to="/demo">Try the Demo</Link>
          </Button>
        </div>
      </div>

      {/* Aggressive Marquee Banner */}
      <div className="mt-16 md:mt-24 -mx-4 md:-mx-8 bg-foreground text-background py-5 border-y-[4px] border-foreground overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-2xl md:text-3xl font-bold uppercase tracking-[0.2em] mx-8">
              Free Shipping ✦ New Arrivals ✦ Limited Edition ✦
            </span>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;