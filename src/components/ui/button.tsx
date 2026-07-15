import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill text-sm font-medium transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-fresh-green disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] active:transition-none",
  {
    variants: {
      variant: {
        primary: "bg-maple-red text-paper hover:bg-maple-red-deep shadow-sm",
        gold: "bg-gold text-earth-deep hover:bg-gold-bright shadow-sm",
        accent: "bg-maple-red text-paper hover:bg-maple-red-deep shadow-sm",
        outline:
          "border border-fresh-green/30 text-fresh-green-deep bg-transparent hover:bg-fresh-green-tint",
        "outline-light":
          "border border-paper/40 text-paper bg-transparent hover:bg-paper/10",
        ghost: "text-ink hover:bg-cream",
        link: "text-fresh-green-deep underline-offset-4 hover:underline p-0 h-auto rounded-none",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
