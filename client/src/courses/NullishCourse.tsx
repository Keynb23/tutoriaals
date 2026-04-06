import { useState } from "react";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";

const CODE = `// ── Nullish Coalescing (??) ──────────────────────────────────
// Returns right side ONLY when left is null or undefined.
// Unlike ||, it does NOT trigger on 0, "", or false.

const username = null;
const display  = username ?? "Guest";   // → "Guest"

const count    = 0;
const shown    = count ?? 42;           // → 0   ✓ (0 is valid!)
const legacy   = count || 42;           // → 42  ✗ (treats 0 as missing)

// ── Optional Chaining (?.) ───────────────────────────────────
// Short-circuits to undefined instead of throwing TypeError.

interface User {
  name: string;
  address?: { city?: string };
}

const user: User | null = null;

// Without: crashes with TypeError
// user.address.city

// With: safely returns undefined
const city     = user?.address?.city;           // → undefined
const fallback = user?.address?.city ?? "NYC";  // → "NYC"
const upper    = user?.name?.toUpperCase();     // → undefined

// Arrays
const list: User[] | null = null;
const first = list?.[0];                        // → undefined`;

type TestKey = "null" | "undefined" | "0" | '""' | "false" | '"hello"' | "42";

const VALUES: Record<TestKey, { value: null | undefined | number | string | boolean }> = {
  "null":      { value: null },
  "undefined": { value: undefined },
  "0":         { value: 0 },
  '""':        { value: "" },
  "false":     { value: false },
  '"hello"':   { value: "hello" },
  "42":        { value: 42 },
};

export function NullishCourse() {
  const [selected, setSelected] = useState<TestKey>("null");
  const { value } = VALUES[selected];

  const nullishResult  = value ?? "fallback";
  const orResult       = value || "fallback";
  const isNullish      = value === null || value === undefined;
  const isFalsyNotNull = !isNullish && !value;

  return (
    <CourseLayout
      title="Nullish Coalescing (??) & Optional Chaining (?.)"
      subtitle="Handle null/undefined safely without verbose if-checks"
      tags={["javascript", "operators", "null-safety"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-6">
          {/* ?? diagram */}
          <div className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>
              <Code>??</Code> — nullish coalescing
            </p>
            <div className="space-y-2 pl-2">
              <DiagramRow left="null" op="??" right="fallback" result="fallback" accent />
              <DiagramRow left="undefined" op="??" right="fallback" result="fallback" accent />
              <DiagramRow left='0 / "" / false' op="??" right="fallback" result="left side ✓" />
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          {/* ?. diagram */}
          <div className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>
              <Code>?.</Code> — optional chaining
            </p>
            <div className="space-y-2 pl-2">
              <DiagramRow left="null?.prop" op="" right="" result="undefined (no crash)" accent />
              <DiagramRow left="obj?.prop" op="" right="" result="obj.prop (normal)" />
            </div>
          </div>
        </Card>

        <Callout type="key">
          <strong>The key difference from <Code>||</Code>:</strong> <Code>||</Code> treats <Code>0</Code>, <Code>""</Code>, <Code>false</Code> as "missing". <Code>??</Code> only treats <Code>null</Code> and <Code>undefined</Code> as "missing". Always prefer <Code>??</Code> for default values.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="nullish-coalescing.ts" highlight={[8, 9, 10, 23, 24]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-5">
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Pick a left-side value. See how <Code>??</Code> and <Code>||</Code> differ:
          </p>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(VALUES) as TestKey[]).map((key) => (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className="px-3 py-1.5 rounded-lg text-sm font-mono font-medium transition-all"
                style={
                  selected === key
                    ? { background: "var(--accent)", color: "#000" }
                    : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                }
              >
                {key}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <ResultBox
              expr={`${selected} ?? "fallback"`}
              result={String(nullishResult)}
              note={isNullish ? "null/undefined → uses fallback" : "not null/undefined → keeps left"}
            />
            <ResultBox
              expr={`${selected} || "fallback"`}
              result={String(orResult)}
              note={!value ? "falsy → uses fallback" : "truthy → keeps left"}
            />
          </div>

          {isFalsyNotNull && (
            <div
              className="rounded-lg px-4 py-3 text-sm"
              style={{ background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--text)" }}
            >
              <span style={{ color: "var(--accent)" }}>⚡ Watch this:</span> <Code>{selected}</Code> is falsy but not null/undefined.
              <Code>||</Code> uses the fallback, <Code>??</Code> keeps it. This is the exact bug <Code>??</Code> was designed to prevent.
            </div>
          )}
        </Card>
      </Section>
    </CourseLayout>
  );
}

function DiagramRow({ left, op, right, result, accent }: {
  left: string; op: string; right: string; result: string; accent?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 text-sm font-mono flex-wrap">
      <span style={{ color: "var(--text-muted)" }}>{left}{op ? ` ${op} ${right}` : ""}</span>
      <span style={{ color: "var(--text-muted)" }}>→</span>
      <span
        className="px-2 py-0.5 rounded"
        style={{
          color: accent ? "var(--accent)" : "var(--text-strong)",
          background: accent ? "var(--accent-bg)" : "var(--bg-hover)",
          border: `1px solid ${accent ? "var(--accent-border)" : "var(--border)"}`,
        }}
      >
        {result}
      </span>
    </div>
  );
}

function ResultBox({ expr, result, note }: { expr: string; result: string; note: string }) {
  return (
    <div
      className="rounded-lg p-4 space-y-2"
      style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
    >
      <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{expr}</p>
      <p className="text-xl font-bold font-mono" style={{ color: "var(--text-strong)" }}>
        {result === "undefined"
          ? <span style={{ color: "var(--text-muted)" }}>undefined</span>
          : `"${result}"`
        }
      </p>
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{note}</p>
    </div>
  );
}
