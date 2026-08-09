import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const cardVariants = cva("rounded-2xl border transition-all duration-300", {
  variants: {
    variant: {
      default: "border-border bg-surface/60 backdrop-blur-sm hover:border-primary/40 hover:shadow-glow-sm",
      featured:
        "border-primary bg-surface/80 backdrop-blur-md shadow-glow-md hover:shadow-glow-lg",
      flat: "border-border bg-surface/40",
    },
    padding: {
      default: "p-6",
      lg: "p-8",
      none: "",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "default",
  },
});

interface CardProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

export function Card({ className, variant, padding, ...props }: CardProps) {
  return <div className={cn(cardVariants({ variant, padding }), className)} {...props} />;
}
