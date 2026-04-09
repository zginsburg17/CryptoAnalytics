import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const variants = {
      default: "bg-brand-500 text-white hover:bg-brand-600 shadow-sm",
      secondary: "bg-zinc-700 text-zinc-100 hover:bg-zinc-600",
      outline: "border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100",
      ghost: "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100",
      destructive: "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30",
    };
    const sizes = {
      sm: "h-7 px-3 text-xs rounded-md gap-1.5",
      md: "h-9 px-4 text-sm rounded-lg gap-2",
      lg: "h-11 px-6 text-base rounded-lg gap-2",
      icon: "h-9 w-9 rounded-lg",
    };
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
