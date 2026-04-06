import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

// All accent-related badges now use CSS vars, so they follow the color wheel.
// Semantic badges (beginner/intermediate/advanced) keep fixed colors.
const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
  {
    variants: {
      variant: {
        // role badges — use accent so they shift with the color wheel
        student:      "bg-[var(--accent-bg)] text-[var(--accent)] border border-[var(--accent-border)]",
        instructor:   "bg-[var(--accent-bg)] text-[var(--accent)] border border-[var(--accent-border)]",
        admin:        "bg-red-500/15 text-red-400 border border-red-500/30",
        // difficulty badges — fixed semantic colors
        beginner:     "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
        intermediate: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
        advanced:     "bg-orange-500/15 text-orange-400 border border-orange-500/30",
        default:      "bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border)]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
