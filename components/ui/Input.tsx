import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

const fieldStyles =
  "w-full rounded-lg border border-border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 caret-foreground transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export function Input({ className, ...props }: InputProps) {
  return <input className={cn(fieldStyles, className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaProps) {
  return <textarea className={cn(fieldStyles, "resize-none", className)} {...props} />;
}
