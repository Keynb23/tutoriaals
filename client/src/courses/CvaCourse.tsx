import { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

const CODE = `import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./lib/utils";

const buttonVariants = cva(
  // Base classes — always applied
  "inline-flex items-center rounded-lg font-medium transition-all",
  {
    variants: {
      intent: {
        primary:   "bg-[var(--accent)] text-black hover:opacity-90",
        secondary: "bg-[var(--bg-elevated)] border border-[var(--border)]",
        ghost:     "text-[var(--text-muted)] hover:bg-[var(--bg-hover)]",
        danger:    "bg-red-500/90 text-white hover:bg-red-500",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: { intent: "primary", size: "md" },

    // compoundVariants: extra classes when MULTIPLE variants match
    compoundVariants: [
      { intent: "danger", size: "lg", class: "shadow-lg" },
    ],
  }
);

// VariantProps extracts the TypeScript type from the cva definition
interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

function Button({ className, intent, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ intent, size }), className)} {...props} />
  );
}

// TypeScript enforces only valid combinations:
<Button intent="primary" size="lg">Save</Button>
// <Button intent="invalid" />  ← TypeScript error!

// cn() = clsx + tailwind-merge
// Merges conditional classes AND resolves Tailwind conflicts:
// cn("px-2", "px-4")  → "px-4"  (not "px-2 px-4")`;

const cardVariants = cva("rounded-xl p-4 transition-all", {
  variants: {
    variant: {
      default:  "",
      elevated: "shadow-lg",
      dashed:   "border-dashed",
      accent:   "",
    },
  },
  defaultVariants: { variant: "default" },
});

export function CvaCourse() {
  const [intent, setIntent] = useState<"primary" | "secondary" | "ghost" | "danger" | "success">("primary");
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <CourseLayout
      title="CVA + Tailwind — Component Variants"
      subtitle="Build type-safe design system components with a single source of variant truth"
      tags={["react", "tailwind", "cva", "design-system"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5 text-xs">
            <div>
              <p className="font-semibold mb-2" style={{ color: "#f87171" }}>Without CVA</p>
              <pre
                className="rounded-lg p-3 text-xs overflow-auto"
                style={{ background: "var(--bg)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }}
              >{`// String concatenation hell
const cls = "base " +
  (primary ? "bg-blue-500" : "") +
  (danger  ? "bg-red-500"  : "") +
  (sm ? "h-8" : lg ? "h-12" : "h-10");
// TypeScript: no idea what's valid`}</pre>
            </div>
            <div>
              <p className="font-semibold mb-2" style={{ color: "#34d399" }}>With CVA</p>
              <pre
                className="rounded-lg p-3 text-xs overflow-auto"
                style={{ background: "var(--bg)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }}
              >{`// All variants declared explicitly
// TypeScript INFERS valid values
// Tailwind purges unused classes correctly
<Button intent="primary" size="lg" />
// intent="invalid" → TypeScript error!`}</pre>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            <p className="font-semibold mb-1" style={{ color: "var(--text)" }}>The <Code>cn()</Code> helper</p>
            <p>Combines <Code>clsx</Code> (conditional classes) + <Code>tailwind-merge</Code> (deduplicates conflicting classes).</p>
            <p className="mt-1"><Code>cn("px-2", "px-4")</Code> → <Code>"px-4"</Code> — without it, className overrides break.</p>
          </div>
        </Card>

        <Callout type="tip">
          CVA is the standard pattern for design systems in React + Tailwind. shadcn/ui, Radix Themes, and most modern component libraries use it under the hood.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="Button.tsx" highlight={[4, 5, 19, 30, 34, 35, 36]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-6">
          {/* Button playground */}
          <div className="space-y-4">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>Button variant playground</p>

            <div>
              <p className="text-xs mb-2 font-mono" style={{ color: "var(--text-muted)" }}>intent:</p>
              <div className="flex flex-wrap gap-2">
                {(["primary", "secondary", "ghost", "danger", "success"] as const).map(v => (
                  <button
                    key={v}
                    onClick={() => setIntent(v)}
                    className="px-3 py-1.5 rounded text-sm font-mono transition-all"
                    style={intent === v
                      ? { background: "var(--accent)", color: "#000" }
                      : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                    }
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs mb-2 font-mono" style={{ color: "var(--text-muted)" }}>size:</p>
              <div className="flex gap-2">
                {(["sm", "md", "lg"] as const).map(v => (
                  <button
                    key={v}
                    onClick={() => setSize(v)}
                    className="px-3 py-1.5 rounded text-sm font-mono transition-all"
                    style={size === v
                      ? { background: "var(--accent)", color: "#000" }
                      : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                    }
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button intent={intent} size={size}>Click me</Button>
              <code className="text-xs font-mono px-3 py-2 rounded" style={{ background: "var(--bg)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                intent="{intent}" size="{size}"
              </code>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          {/* Badge variants */}
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-strong)" }}>Badge variants</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="student">student</Badge>
              <Badge variant="instructor">instructor</Badge>
              <Badge variant="admin">admin</Badge>
              <Badge variant="beginner">beginner</Badge>
              <Badge variant="intermediate">intermediate</Badge>
              <Badge variant="advanced">advanced</Badge>
            </div>
            <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
              student/instructor badges use <Code>var(--accent)</Code> — change the color wheel and they update instantly.
            </p>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          {/* Card variants */}
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-strong)" }}>Card variants (CVA)</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { variant: "default"  as const, extra: {}, label: "default" },
                { variant: "elevated" as const, extra: {}, label: "elevated" },
                { variant: "dashed"   as const, extra: { borderColor: "var(--border)" }, label: "dashed" },
                { variant: "accent"   as const, extra: { background: "var(--accent-bg)", border: "1px solid var(--accent-border)" }, label: "accent" },
              ].map(({ variant, extra, label }) => (
                <div
                  key={label}
                  className={cn(cardVariants({ variant }))}
                  style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", ...extra }}
                >
                  <p className="text-xs font-mono mb-1" style={{ color: "var(--text-muted)" }}>variant="{label}"</p>
                  <p className="text-sm font-medium" style={{ color: "var(--text-strong)" }}>Card content</p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </Section>
    </CourseLayout>
  );
}
