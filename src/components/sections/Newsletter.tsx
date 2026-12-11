import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { subscribeEmail } from "@/lib/subscribeEmail";
import { useShopify } from "@/contexts/ShopifyContext";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const { isDemo } = useShopify();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await subscribeEmail(email, { isDemo });
    toast({
      title: result.title,
      description: result.description,
      variant: result.status === "invalid" ? "destructive" : undefined,
    });
    if (result.status !== "invalid") setEmail("");
  };

  return (
    <section className="px-4 md:px-8 py-20 md:py-32">
      <div className="bg-foreground text-background border-[4px] border-foreground p-10 md:p-16 lg:p-20 relative overflow-hidden">
        {/* Aggressive Decorative Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-lavender border-[4px] border-background rotate-12 translate-x-1/3 -translate-y-1/3" />
        
        <div className="absolute top-8 right-1/4 w-12 h-12 bg-lemon border-[3px] border-background rotate-45 hidden md:block" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-block bg-peach text-foreground px-6 py-2 mb-8 rotate-[-2deg] border-[3px] border-background">
            <span className="text-xs font-bold uppercase tracking-[0.3em]">Exclusive Access</span>
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-none tracking-tight mb-6">
            Join the<br />
            <span className="text-stroke-inverse">Club</span>
          </h2>
          <p className="text-xl md:text-2xl mb-10 opacity-80 font-mono">
            Get early access to new drops, exclusive deals, and stuff we don't
            tell anyone else about.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              aria-label="Email address"
              className="flex-1 px-5 py-4 bg-background text-foreground border-[4px] border-background font-mono text-sm uppercase tracking-wide placeholder:text-muted-foreground focus:outline-none focus:ring-0"
              required
            />
            <Button variant="lemon" type="submit" className="brutal-shadow-sm text-lg px-8">
              Subscribe →
            </Button>
          </form>

          <p className="text-xs mt-6 opacity-50 uppercase tracking-widest">
            We respect your inbox. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
