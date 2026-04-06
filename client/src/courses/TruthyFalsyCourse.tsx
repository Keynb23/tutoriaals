import { useState } from "react";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";

const CODE = `// ── The complete list of falsy values (only 8) ──────────────
const FALSY = [false, 0, -0, 0n, "", null, undefined, NaN];
// Everything else is truthy — including [], {}, "0", -1

// ── Logical NOT (!) ──────────────────────────────────────────
const isLoggedIn = false;
const isGuest    = !isLoggedIn;   // → true

// Double NOT (!!) coerces any value to boolean
const hasName  = !!"Alex";        // → true
const noName   = !!"";            // → false
const hasCount = !!42;            // → true
const noCount  = !!0;             // → false

// ── Logical AND (&&) — "guard" pattern ──────────────────────
// Returns left if falsy, otherwise returns RIGHT side
const isAuth = true;
const el = isAuth && <UserAvatar />;  // renders Avatar
const nothing = false && <UserAvatar />;  // returns false (renders nothing)

// ── Logical OR (||) — "default" pattern ─────────────────────
// Returns left if truthy, otherwise returns RIGHT side
const role = user.role || "student";       // fallback if role is falsy
const port = process.env.PORT || 3000;     // classic Node.js config pattern

// ── Short-circuit evaluation ─────────────────────────────────
let hit = false;
false && (hit = true);  // right never executes
true  || (hit = true);  // right never executes
// hit is still false — JavaScript stops evaluating early

// ── In JSX ───────────────────────────────────────────────────
function Header({ user }: { user: User | null }) {
  return (
    <div>
      {user && <img src={user.avatar} />}             // && guard
      {user ? <span>{user.name}</span> : <span>Guest</span>}  // ternary
      <span>{user?.name ?? "Guest"}</span>             // nullish fallback
    </div>
  );
}`;

const ALL_VALUES: Array<{ value: unknown; label: string }> = [
  { value: true,      label: "true" },
  { value: false,     label: "false" },
  { value: 1,         label: "1" },
  { value: 0,         label: "0" },
  { value: -1,        label: "-1" },
  { value: "hello",   label: '"hello"' },
  { value: "",        label: '""' },
  { value: null,      label: "null" },
  { value: undefined, label: "undefined" },
  { value: [],        label: "[]" },
  { value: {},        label: "{}" },
  { value: NaN,       label: "NaN" },
];

export function TruthyFalsyCourse() {
  const [selected, setSelected] = useState(0);
  const current = ALL_VALUES[selected];
  const isTruthy = Boolean(current.value);

  return (
    <CourseLayout
      title="Truthy, Falsy & Logical Operators"
      subtitle="Understand JS coercion and use ! || && effectively"
      tags={["javascript", "operators", "coercion"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "#f87171" }}>Falsy (only 8 values)</p>
              <div className="space-y-1">
                {["false", "0", "-0", "0n (BigInt)", '""', "null", "undefined", "NaN"].map((v) => (
                  <div key={v} className="flex items-center gap-2 font-mono text-sm">
                    <span style={{ color: "#f87171" }}>✗</span>
                    <code
                      className="px-2 py-0.5 rounded text-xs"
                      style={{ background: "rgba(248,113,113,0.08)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }}
                    >
                      {v}
                    </code>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-3" style={{ color: "#34d399" }}>Truthy (everything else)</p>
              <div className="space-y-1">
                {['"any string"', "nonzero numbers", "true", "[] ← empty array!", "{} ← empty object!", "function(){}", "Infinity"].map((v) => (
                  <div key={v} className="flex items-center gap-2 font-mono text-sm">
                    <span style={{ color: "#34d399" }}>✓</span>
                    <code
                      className="px-2 py-0.5 rounded text-xs"
                      style={{ background: "rgba(52,211,153,0.08)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }}
                    >
                      {v}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Callout type="warning">
          <strong>Common gotcha:</strong> <Code>[]</Code> and <Code>{"{}"}</Code> are <em>truthy</em> even when empty. Only <Code>null</Code> and <Code>undefined</Code> are falsy for reference types.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="truthy-falsy.ts" highlight={[7, 9, 10, 11, 12, 16, 17, 22, 23]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-5">
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Click a value to inspect all operators:</p>

          <div className="flex flex-wrap gap-2">
            {ALL_VALUES.map((v, i) => (
              <button
                key={v.label}
                onClick={() => setSelected(i)}
                className="px-3 py-1.5 rounded-lg text-sm font-mono font-medium transition-all"
                style={
                  selected === i
                    ? { background: "var(--accent)", color: "#000" }
                    : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                }
              >
                {v.label}
              </button>
            ))}
          </div>

          <div
            className="rounded-xl p-5 text-center"
            style={{
              border: `1px solid ${isTruthy ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
              background: isTruthy ? "rgba(52,211,153,0.05)" : "rgba(248,113,113,0.05)",
            }}
          >
            <p className="text-3xl mb-2">{isTruthy ? "✅" : "❌"}</p>
            <p className="text-2xl font-bold font-mono" style={{ color: "var(--text-strong)" }}>{current.label}</p>
            <p className="text-base font-semibold mt-1" style={{ color: isTruthy ? "#34d399" : "#f87171" }}>
              is {isTruthy ? "TRUTHY" : "FALSY"}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { expr: `Boolean(${current.label})`,        result: String(Boolean(current.value)) },
              { expr: `!${current.label}`,                result: String(!current.value) },
              { expr: `!!${current.label}`,               result: String(!!current.value) },
              { expr: `${current.label} && "yes"`,        result: current.value ? '"yes"' : current.label },
              { expr: `${current.label} || "fallback"`,   result: current.value ? current.label : '"fallback"' },
              { expr: `${current.label} ?? "fallback"`,   result: (current.value === null || current.value === undefined) ? '"fallback"' : current.label },
            ].map(({ expr, result }) => (
              <div
                key={expr}
                className="rounded-lg p-3"
                style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-mono mb-1" style={{ color: "var(--text-muted)" }}>{expr}</p>
                <p className="font-bold font-mono" style={{ color: "var(--accent)" }}>{result}</p>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </CourseLayout>
  );
}
