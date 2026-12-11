import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    storefront: [
      { name: "Home", href: "/" },
      { name: "Shop", href: "/shop" },
      { name: "Cart", href: "/cart" },
      { name: "Live Demo", href: "/demo" },
    ],
  };

  return (
    <footer className="border-t-[3px] border-foreground">
      <div className="px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="text-2xl font-bold uppercase tracking-tighter">
              BRUTAL<span className="bg-mint px-1">SHOP</span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Bold products for bold people. No compromises.
            </p>
          </div>

          {/* Links */}
          <div>
            <h2 className="font-bold uppercase tracking-wide mb-4 text-base">Explore</h2>
            <ul className="space-y-2">
              {footerLinks.storefront.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:bg-lemon px-1 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-[3px] border-foreground px-4 md:px-8 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-muted-foreground">
            © {currentYear} BRUTALSHOP. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://lovable.dev"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-foreground"
            >
              Built with Lovable
            </a>
            {/* Dev button to access onboarding */}
            {import.meta.env.DEV && (
            <button
              onClick={() => {
                localStorage.removeItem("onboarding_complete");
                localStorage.removeItem("shopify_credentials");
                localStorage.removeItem("shopify_cart_id");
                localStorage.removeItem("shopify_demo_mode");
                window.location.reload();
              }}
              className="px-2 py-1 text-xs font-mono bg-destructive text-destructive-foreground border border-foreground opacity-50 hover:opacity-100 transition-opacity"
            >
              DEV: Reset
            </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
