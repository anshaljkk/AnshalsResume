import { Home, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import pullMeSticker from "@/assets/pull-me-sticker.png";
import { useShopify } from "@/contexts/ShopifyContext";

const FolderTabs = () => {
  const location = useLocation();
  const { totalItems } = useShopify();
  
  const tabs = [
    { name: "Home", href: "/", color: "bg-mint", icon: Home },
    { name: "Shop", href: "/shop", color: "bg-peach" },
    { name: "Cart", href: "/cart", color: "bg-lemon", icon: ShoppingBag, showBadge: true },
  ];

  return (
    <>
      {/* Sticker - above the page (hidden on mobile) */}
      <div aria-hidden="true" className="hidden md:flex fixed right-4 lg:right-12 top-1/2 -translate-y-1/2 z-50 flex-col items-center pointer-events-none" style={{ marginTop: '-260px' }}>
        <img 
          src={pullMeSticker} 
          alt="Pull me!" 
          className="w-32 lg:w-36 drop-shadow-[0_8px_12px_rgba(0,0,0,0.35)]"
        />
      </div>
      {/* Tabs - behind the page (hidden on mobile) */}
      <nav aria-label="Main" className="hidden md:flex fixed right-10 lg:right-20 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-2" style={{ marginTop: '20px' }}>
        {tabs.map((tab, index) => (
          <Link
            key={tab.name}
            to={tab.href}
            aria-label={tab.showBadge && totalItems > 0 ? `${tab.name}, ${totalItems} item${totalItems === 1 ? "" : "s"}` : tab.name}
            aria-current={location.pathname === tab.href ? "page" : undefined}
            className={`${tab.color} border-[3px] border-foreground rounded-r-xl py-5 pl-10 pr-4 md:pl-12 md:pr-5 font-black uppercase text-base md:text-lg tracking-wide text-foreground translate-x-2 hover:translate-x-8 transition-transform duration-300 ease-out shadow-[3px_3px_0_0_hsl(var(--foreground))] flex items-center justify-center relative`}
            style={{ 
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
          >
            {tab.icon ? (
              <>
                <tab.icon className="h-6 w-6" aria-hidden="true" />
                {tab.showBadge && totalItems > 0 && (
                  <span className="absolute -top-1 -left-1 bg-peach text-foreground text-xs font-bold w-5 h-5 flex items-center justify-center border-2 border-foreground rounded-full">
                    {totalItems}
                  </span>
                )}
              </>
            ) : (
              <span>{tab.name}</span>
            )}
          </Link>
        ))}
      </nav>
    </>
  );
};

export default FolderTabs;
