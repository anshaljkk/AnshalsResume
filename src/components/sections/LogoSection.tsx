const LogoSection = () => {
  return (
    <section className="py-24 md:py-40 bg-foreground relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-mint rotate-12 opacity-30" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-peach rotate-[-8deg] opacity-30" />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-lavender rotate-45 opacity-20" />
      
      <div className="w-full px-4 md:px-8 relative z-10 overflow-hidden">
        <div className="text-center">
          <a 
            href="/" 
            className="font-mono text-[12vw] md:text-[10vw] font-black uppercase tracking-tighter text-background leading-none inline-block hover:scale-105 transition-transform duration-300"
          >
            BRUTAL<span className="bg-mint text-foreground px-2 md:px-4">SHOP</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
