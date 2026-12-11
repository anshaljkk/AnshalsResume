import { ReactNode } from "react";
import MobileNav from "./MobileNav";
import ExitDemoButton from "./ExitDemoButton";

interface SiteFrameProps {
  children: ReactNode;
}

const SiteFrame = ({ children }: SiteFrameProps) => {
  return (
    <div className="relative min-h-screen bg-foreground p-4 md:p-10 md:pr-24 lg:p-20 lg:pr-32">
      <div className="grain-overlay pointer-events-none" />
      <div className="crt-overlay pointer-events-none" />
      <MobileNav />
      {/* Renders only in the demo — the visitor's one way out, on every screen. */}
      <ExitDemoButton />
      <main className="relative z-20 min-h-[calc(100vh-40px)] md:min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-160px)] rounded-3xl border-[8px] border-foreground bg-background overflow-hidden shadow-[inset_0_0_0_2px_hsl(var(--background))]">
        {children}
      </main>
    </div>
  );
};

export default SiteFrame;
