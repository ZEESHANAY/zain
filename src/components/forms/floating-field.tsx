"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  error?: string;
  className?: string;
};

type FloatingFieldProps =
  | (BaseProps & { as?: "input" } & React.InputHTMLAttributes<HTMLInputElement>)
  | (BaseProps & { as: "textarea" } & React.TextareaHTMLAttributes<HTMLTextAreaElement>);

/**
 * §17.2 form field: floating labels, animated focus border, shake-on-error.
 * Shared by Apply Now (§9.6) and Contact (§9.7) forms.
 */
export function FloatingField({ label, error, as = "input", className, ...props }: FloatingFieldProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const hasValue = Boolean(props.value ?? props.defaultValue);
  const floated = focused || hasValue;

  const fieldClassName = cn(
    "peer w-full rounded-input border bg-paper px-4 pb-2 pt-5 text-sm text-ink transition-colors focus-visible:outline-none focus-visible:ring-2",
    as === "textarea" ? "min-h-32" : "h-14",
    error ? "border-maple-red focus-visible:ring-maple-red" : "border-line focus-visible:ring-fresh-green",
    className
  );

  return (
    <motion.div
      className="relative"
      animate={error && !reduceMotion ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.4 }}
    >
      {as === "textarea" ? (
        <textarea
          id={id}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          onFocus={(e) => {
            setFocused(true);
            (props.onFocus as React.FocusEventHandler<HTMLTextAreaElement> | undefined)?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            (props.onBlur as React.FocusEventHandler<HTMLTextAreaElement> | undefined)?.(e);
          }}
          className={fieldClassName}
        />
      ) : (
        <input
          id={id}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          onFocus={(e) => {
            setFocused(true);
            (props.onFocus as React.FocusEventHandler<HTMLInputElement> | undefined)?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            (props.onBlur as React.FocusEventHandler<HTMLInputElement> | undefined)?.(e);
          }}
          className={fieldClassName}
        />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 text-ink-soft transition-all duration-150",
          floated ? "top-2 text-xs" : "top-1/2 -translate-y-1/2 text-sm"
        )}
      >
        {label}
      </label>
      {error && <p className="mt-1.5 text-xs text-maple-red-deep">{error}</p>}
    </motion.div>
  );
}
