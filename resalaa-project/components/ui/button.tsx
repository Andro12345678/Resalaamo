import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-black transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-resalaa-red/70 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-resalaa-red px-7 py-4 text-white shadow-glow hover:-translate-y-1 hover:shadow-[0_0_58px_rgba(226,27,35,0.55)]",
        glass:
          "border border-white/15 bg-white/[0.07] px-7 py-4 text-white backdrop-blur-2xl hover:border-white/35 hover:bg-white/[0.12]",
        ghost:
          "px-4 py-2 text-white/78 hover:bg-white/10 hover:text-white"
      },
      size: {
        default: "",
        icon: "h-11 w-11 p-0",
        lg: "px-9 py-5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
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
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
        {props.children}
        <span className="pointer-events-none absolute inset-y-0 -right-1/2 w-1/3 -skew-x-12 bg-white/35 blur-sm transition group-hover:animate-shine" />
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
