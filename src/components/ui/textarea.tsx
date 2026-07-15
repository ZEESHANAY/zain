import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

function Textarea({ className, hasError, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full rounded-input border bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green disabled:cursor-not-allowed disabled:opacity-50",
        hasError
          ? "border-maple-red focus-visible:ring-maple-red"
          : "border-line",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
