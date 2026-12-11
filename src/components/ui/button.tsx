import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-sm font-bold uppercase tracking-wide ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border-[3px] border-foreground",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        destructive:
          "bg-destructive text-destructive-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        outline:
          "bg-background hover:bg-accent hover:text-accent-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        secondary:
          "bg-secondary text-secondary-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        ghost: "border-transparent hover:bg-accent hover:text-accent-foreground shadow-none",
        link: "border-transparent text-primary underline-offset-4 hover:underline shadow-none",
        mint: "bg-[hsl(158,64%,82%)] text-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        peach: "bg-[hsl(24,100%,87%)] text-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        lavender: "bg-[hsl(270,67%,87%)] text-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
        lemon: "bg-[hsl(54,100%,85%)] text-foreground hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-[4px_4px_0px_hsl(var(--foreground))] hover:shadow-[8px_8px_0px_hsl(var(--foreground))]",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
