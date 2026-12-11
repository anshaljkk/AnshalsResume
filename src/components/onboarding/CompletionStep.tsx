import { Button } from "@/components/ui/button";
import { useOnboarding } from "./OnboardingContext";
import { StepIndicator } from "./StepIndicator";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function CompletionStep() {
  const { completeOnboarding } = useOnboarding();

  const handleEnterStorefront = () => {
    completeOnboarding();
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <StepIndicator currentStep={3} totalSteps={3} />

      <div className="space-y-8 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-20 h-20 bg-accent-mint border-[3px] border-foreground flex items-center justify-center"
          style={{ boxShadow: "var(--shadow-brutal)" }}
        >
          <Check className="w-10 h-10 stroke-[3px]" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight">
            You're All Set
          </h1>
          <p className="text-muted-foreground font-mono text-sm">
            Your storefront is ready. Time to explore.
          </p>
        </div>

        <Button
          variant="mint"
          size="lg"
          onClick={handleEnterStorefront}
          className="w-full sm:w-auto min-w-[200px]"
        >
          Enter Storefront
        </Button>

        {import.meta.env.DEV && (
          <button
            onClick={handleEnterStorefront}
            className="absolute top-4 right-4 px-2 py-1 text-xs font-mono bg-destructive text-destructive-foreground border border-foreground opacity-50 hover:opacity-100"
          >
            DEV: Complete →
          </button>
        )}
      </div>
    </div>
  );
}
