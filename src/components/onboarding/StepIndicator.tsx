import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
        <div key={step} className="flex items-center gap-2">
          <div
            className={cn(
              "w-8 h-8 flex items-center justify-center border-[3px] border-foreground font-mono text-sm font-bold",
              step === currentStep && "bg-accent-mint",
              step < currentStep && "bg-foreground text-background",
              step > currentStep && "bg-background"
            )}
          >
            {step < currentStep ? "✓" : step}
          </div>
          {step < totalSteps && (
            <div
              className={cn(
                "w-8 h-[3px]",
                step < currentStep ? "bg-foreground" : "bg-muted"
              )}
            />
          )}
        </div>
      ))}
      <span className="ml-4 font-mono text-sm text-muted-foreground">
        Step {currentStep} of {totalSteps}
      </span>
    </div>
  );
}
