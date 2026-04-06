import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// CVA: define all visual variants in one place.
// The "primary" intent uses CSS vars so it automatically follows the accent color wheel.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer",
  {
    variants: {
      intent: {
        // primary uses the accent CSS variable — updates live with the color wheel
        primary:   "bg-[var(--accent)] text-black hover:opacity-90",
        secondary: "bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-strong)] border border-[var(--border)]",
        ghost:     "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-strong)]",
        danger:    "bg-red-500/90 text-white hover:bg-red-500",
        success:   "bg-emerald-500/90 text-white hover:bg-emerald-500",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, intent, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ intent, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
