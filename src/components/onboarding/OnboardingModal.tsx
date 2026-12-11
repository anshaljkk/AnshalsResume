import { useOnboarding } from "./OnboardingContext";
import { ShopifyConnectionStep } from "./ShopifyConnectionStep";
import { EmailOptInStep } from "./EmailOptInStep";
import { CompletionStep } from "./CompletionStep";
import { motion, AnimatePresence } from "framer-motion";

export function OnboardingModal() {
  const { isOnboardingComplete, currentStep } = useOnboarding();

  if (isOnboardingComplete) {
    return null;
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ShopifyConnectionStep />;
      case 2:
        return <EmailOptInStep />;
      case 3:
        return <CompletionStep />;
      default:
        return <ShopifyConnectionStep />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="dialog"
      aria-modal="true"
      aria-label="Store setup"
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center p-6"
    >
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* CRT overlay */}
      <div className="crt-overlay" />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full"
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
