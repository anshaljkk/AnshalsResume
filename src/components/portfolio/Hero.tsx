import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => (
  <section id="top" className="relative px-4 md:px-8 pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-64 md:w-48 md:h-96 bg-lavender border-[4px] border-foreground -z-10 translate-x-1/3" />
    <div className="absolute bottom-0 left-0 w-48 h-32 md:w-72 md:h-48 bg-peach border-[4px] border-foreground -z-10 -translate-x-1/4 translate-y-1/4" />
    <div className="absolute top-1/3 right-1/3 w-16 h-16 md:w-24 md:h-24 bg-mint border-[4px] border-foreground rotate-45 -z-10" />
    <div className="absolute bottom-1/4 right-1/4 w-8 h-8 md:w-12 md:h-12 bg-lemon border-[4px] border-foreground -z-10" />

    <div className="max-w-6xl">
      <div className="inline-block bg-lemon border-[4px] border-foreground px-6 py-3 mb-8 rotate-[-3deg] brutal-shadow-sm">
        <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em]">
          BSc IT & Business Management · St. Xavier's College, Mumbai
        </span>
      </div>

      <h1 className="text-6xl md:text-8xl lg:text-[150px] font-bold uppercase leading-none tracking-tight mb-10">
        <span className="block">Ansh</span>
        <span className="block">
          <span className="bg-mint px-3 md:px-6 inline-block rotate-2 border-[4px] border-foreground brutal-shadow">Chauhan</span>
        </span>
      </h1>

      <p className="text-xl md:text-3xl font-bold uppercase tracking-tight mb-6 max-w-3xl">
        Building at the intersection of Technology, Business & Strategy.
      </p>

      <div className="border-l-[6px] border-foreground pl-6 mb-10 max-w-2xl">
        <p className="text-base md:text-xl font-mono leading-relaxed">
          <span className="bg-peach px-1">Final-year student interested in computer engineering, consulting, strategy and analytics.</span>{" "}
          I enjoy solving problems with both data and technology.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="group brutal-shadow hover:brutal-shadow-hover text-lg px-8 py-6" asChild>
          <a href="#projects">
            View My Work
            <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2" />
          </a>
        </Button>
        <Button variant="outline" size="lg" className="brutal-shadow-sm hover:brutal-shadow text-lg px-8 py-6" asChild>
          <a href="#contact">Get In Touch</a>
        </Button>
      </div>
    </div>

    <div className="mt-16 md:mt-24 -mx-4 md:-mx-8 bg-foreground text-background py-5 border-y-[4px] border-foreground overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-2xl md:text-3xl font-bold uppercase tracking-[0.2em] mx-8">
            Technology ✦ Business ✦ Strategy ✦ Analytics ✦
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Hero;
