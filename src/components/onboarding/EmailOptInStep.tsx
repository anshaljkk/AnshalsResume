import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useOnboarding } from "./OnboardingContext";
import { StepIndicator } from "./StepIndicator";
import { z } from "zod";
import { Wrench, DollarSign, Zap, Eye } from "lucide-react";

const emailSchema = z.string().email("Please enter a valid email address");

export function EmailOptInStep() {
  const { setCurrentStep } = useOnboarding();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);

    const validation = emailSchema.safeParse(email.trim());
    if (!validation.success) {
      setError(validation.error.errors[0].message);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/submit-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            email: email.trim(),
            templateId: "neo-pastel-brutalism",
            timestamp: new Date().toISOString(),
          }),
        }
      );

      if (response.ok) {
        setCurrentStep(3);
      } else {
        // Still proceed even if webhook fails
        setCurrentStep(3);
      }
    } catch (error) {
      // Still proceed even if there's an error
      setCurrentStep(3);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = () => {
    setCurrentStep(3);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <StepIndicator currentStep={2} totalSteps={3} />

      <div className="space-y-6">
        {/* Eyebrow */}
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Most won't click this. That's the point.
        </p>

        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight leading-tight">
            Build the Brand. Not Just the Store.
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            You didn't just buy a template — you bought time.
            <br />
            Let's make sure you use it to scale, not stall.
          </p>
        </div>

        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            We send a short, private email once a month to founders building beyond the template.
          </p>
          
          <div className="space-y-2">
            <p className="font-semibold text-foreground">You'll learn:</p>
            <ul className="space-y-2 text-xs leading-relaxed">
              <li className="flex items-start gap-2">
                <Wrench className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>When custom builds actually make sense — and when they waste money</span>
              </li>
              <li className="flex items-start gap-2">
                <DollarSign className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Real pricing ranges from $3K to $50K+ (no agency fluff)</span>
              </li>
              <li className="flex items-start gap-2">
                <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>What breaks at scale and how to fix it early</span>
              </li>
              <li className="flex items-start gap-2">
                <Eye className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Behind-the-scenes updates from our product ecosystem (before they go public)</span>
              </li>
            </ul>
          </div>

          <p className="italic text-xs">
            It's not a newsletter. It's a field report for brand builders.
            <br />
            We only send it to buyers. There are no archives.
          </p>
        </div>

        <div className="space-y-3">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError(null);
            }}
            className="font-mono"
          />
          {error && (
            <p className="text-sm text-destructive font-mono">{error}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Button
            variant="mint"
            onClick={handleSubmit}
            disabled={!email || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Sending..." : "Send Me the Brief"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            No spam. No fluff. Just signal.
          </p>
        </div>

        <button
          onClick={handleSkip}
          className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip for now — I'll grow at my own pace
        </button>

        {import.meta.env.DEV && (
          <button
            onClick={() => setCurrentStep(3)}
            className="absolute top-4 right-4 px-2 py-1 text-xs font-mono bg-destructive text-destructive-foreground border border-foreground opacity-50 hover:opacity-100"
          >
            DEV: Skip →
          </button>
        )}
      </div>
    </div>
  );
}
