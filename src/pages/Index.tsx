import SiteFrame from "@/components/layout/SiteFrame";
import Logo from "@/components/layout/Logo";
import FolderTabs from "@/components/layout/FolderTabs";
import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import ProductShowcase from "@/components/sections/ProductShowcase";
import Benefits from "@/components/sections/Benefits";
import CustomerReviews from "@/components/sections/CustomerReviews";
import CategoryBanner from "@/components/sections/CategoryBanner";
import Newsletter from "@/components/sections/Newsletter";
import LogoSection from "@/components/sections/LogoSection";
import Footer from "@/components/sections/Footer";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <>
      <FolderTabs />
      <SiteFrame>
        {/* Page entrance overlay animation */}
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 bg-foreground z-50 origin-top"
        />
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 bg-mint z-40 origin-top"
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Logo />
        </motion.div>
        <div>
          <Hero />
          <FeaturedProducts />
          <ProductShowcase />
          <Benefits />
          <CustomerReviews />
          <CategoryBanner />
          <Newsletter />
          <LogoSection />
        </div>
        <Footer />
      </SiteFrame>
    </>
  );
};

export default Index;
