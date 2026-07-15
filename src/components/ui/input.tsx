import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

function Input({ className, hasError, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "flex h-12 w-full rounded-input border bg-paper px-4 py-2 text-sm text-ink placeholder:text-ink-soft/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fresh-green disabled:cursor-not-allowed disabled:opacity-50",
        hasError
          ? "border-maple-red focus-visible:ring-maple-red"
          : "border-line",
        className
      )}
      {...props}
    />
  );
}

export { Input };
