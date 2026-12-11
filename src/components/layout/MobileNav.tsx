import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navSections } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Burger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-[60] w-12 h-12 bg-foreground text-background rounded-xl border-[3px] border-foreground shadow-[3px_3px_0_0_hsl(var(--primary))] flex items-center justify-center transition-transform hover:scale-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_0_hsl(var(--primary))]"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-foreground/50 z-[55]"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-64 bg-background border-l-[4px] border-foreground z-[58] p-6 pt-20"
            >
              <ul className="flex flex-col gap-3">
                {navSections.map((tab, index) => (
                  <motion.li
                    key={tab.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={`#${tab.id}`}
                      onClick={() => setIsOpen(false)}
                      className={`${tab.color} border-[3px] border-foreground rounded-xl py-4 px-6 font-bold uppercase text-sm tracking-wide text-foreground shadow-[3px_3px_0_0_hsl(var(--foreground))] flex items-center gap-3 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[5px_5px_0_0_hsl(var(--foreground))] transition-all duration-200 relative`}
                    >
                      <span>{tab.name}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNav;
