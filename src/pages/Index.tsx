import SiteFrame from "@/components/layout/SiteFrame";
import Logo from "@/components/layout/Logo";
import FolderTabs from "@/components/layout/FolderTabs";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/portfolio/Hero";
import { About, Achievements, Contact, Education, Experience, Projects, Skills } from "@/components/portfolio/Sections";
import { motion } from "framer-motion";

const Index = () => (
  <>
    <FolderTabs />
    <SiteFrame>
      <motion.div initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 bg-foreground z-50 origin-top" />
      <motion.div initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 bg-mint z-40 origin-top" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
        <Logo />
      </motion.div>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Achievements />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </SiteFrame>
  </>
);
export default Index;
