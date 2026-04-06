import { type ReactNode } from "react";

interface CourseLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  tags?: string[];
}

export function CourseLayout({ title, subtitle, children, tags }: CourseLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div>
        <div className="flex flex-wrap gap-2 mb-3">
          {tags?.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2 py-0.5 rounded"
              style={{ background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}
            >
              #{tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--text-strong)" }}>
          {title}
        </h1>
        <p className="mt-2 text-lg" style={{ color: "var(--text-muted)" }}>
          {subtitle}
        </p>
      </div>
      {children}
    </div>
  );
}

interface SectionProps {
  label: string;
  icon: string;
  children: ReactNode;
  className?: string;
}

export function Section({ label, icon, children, className }: SectionProps) {
  return (
    <div className={`space-y-4 ${className ?? ""}`}>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

// A white/surface card — the main container for diagrams, demos, etc.
interface CardProps { children: ReactNode; className?: string; }
export function Card({ children, className }: CardProps) {
  return (
    <div
      className={`rounded-xl p-6 ${className ?? ""}`}
      style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}
    >
      {children}
    </div>
  );
}

interface CalloutProps {
  type?: "info" | "tip" | "warning" | "key";
  children: ReactNode;
}
export function Callout({ type = "info", children }: CalloutProps) {
  const icons = { info: "ℹ️", tip: "💡", warning: "⚠️", key: "🔑" };
  return (
    <div
      className="rounded-xl p-4 text-sm"
      style={{ background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--text)" }}
    >
      <span className="mr-2">{icons[type]}</span>
      {children}
    </div>
  );
}

// Inline code pill
export function Code({ children }: { children: ReactNode }) {
  return (
    <code
      className="font-mono text-sm px-1.5 py-0.5 rounded"
      style={{ background: "var(--bg-elevated)", color: "var(--accent)", border: "1px solid var(--border)" }}
    >
      {children}
    </code>
  );
}

// A row showing input → output for operator demos
export function FlowRow({ from, to, good }: { from: string; to: string; good: boolean }) {
  return (
    <div className="flex items-center gap-3 text-sm font-mono">
      <span style={{ color: "var(--text-muted)" }}>{from}</span>
      <span style={{ color: "var(--text-muted)" }}>→</span>
      <span
        className="px-2 py-0.5 rounded"
        style={{
          background: good ? "rgba(52,211,153,0.08)" : "rgba(248,113,113,0.08)",
          color: good ? "#34d399" : "#f87171",
          border: `1px solid ${good ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`,
        }}
      >
        {to}
      </span>
    </div>
  );
}
