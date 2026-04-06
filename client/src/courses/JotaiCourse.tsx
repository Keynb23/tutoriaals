import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { counterAtom, doubledCountAtom, resetCounterAtom } from "../store/atoms";

const CODE = `import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";

// ── Primitive atom ────────────────────────────────────────────
// A shareable value — like useState but accessible anywhere
const counterAtom = atom(0);

// ── Derived atom (read-only) ──────────────────────────────────
// Computes from other atoms, updates automatically
const doubledAtom = atom((get) => get(counterAtom) * 2);

// ── Write-only atom (action) ──────────────────────────────────
// null initial value, second arg is the write function
const resetAtom = atom(null, (_get, set) => {
  set(counterAtom, 0);
});

// ── Hooks ─────────────────────────────────────────────────────
function Counter() {
  const [count, setCount] = useAtom(counterAtom);     // read + write
  const doubled           = useAtomValue(doubledAtom); // read-only
  const reset             = useSetAtom(resetAtom);     // write-only (no re-render on reads)

  return (
    <>
      <p>{count} → doubled: {doubled}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}

// ── Jotai vs Zustand ──────────────────────────────────────────
// Zustand: one global singleton — use for auth, theme, cart
// Jotai:   many small atoms — use for UI toggles, local feature state
// Atoms reset when all subscribers unmount (unlike Zustand)`;

export function JotaiCourse() {
  const [count, setCount] = useAtom(counterAtom);
  const doubled = useAtomValue(doubledCountAtom);
  const reset = useSetAtom(resetCounterAtom);

  return (
    <CourseLayout
      title="Jotai — Atomic State"
      subtitle="Compose small, scoped atoms instead of one big store"
      tags={["react", "state", "jotai", "atoms"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            {[
              { sig: "atom(value)",       title: "Primitive",   desc: "A shareable value. Like useState but any component can subscribe." },
              { sig: "atom(get => ...)",  title: "Derived",     desc: "Reads other atoms and returns a computed value. Read-only. Auto-updates." },
              { sig: "atom(null, setter)", title: "Write-only", desc: "An action. Components using it don't re-render when other atoms change." },
            ].map(({ sig, title, desc }) => (
              <div key={title} className="rounded-lg p-4 space-y-2" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="font-semibold text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{title}</p>
                <Code>{sig}</Code>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          <div className="grid sm:grid-cols-2 gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
            <div>
              <p className="font-semibold mb-2" style={{ color: "var(--text)" }}>Use Jotai for:</p>
              {["UI open/close state", "Selected tab, active item", "Per-feature counters or toggles", "State that resets on unmount"].map(i => <p key={i}>• {i}</p>)}
            </div>
            <div>
              <p className="font-semibold mb-2" style={{ color: "var(--text)" }}>Use Zustand for:</p>
              {["Auth state (user, isLoggedIn)", "App-wide theme or language", "Shopping cart", "State that persists across routes"].map(i => <p key={i}>• {i}</p>)}
            </div>
          </div>
        </Card>

        <Callout type="key">
          Jotai atoms are <strong>not global singletons</strong>. They activate when a component subscribes and are garbage collected when all subscribers unmount. This makes them perfect for co-locating state with the feature that needs it.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="atoms.ts" highlight={[4, 8, 12, 13, 20, 21, 22]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-3">
            <AtomBox label="counterAtom" sublabel="primitive atom" value={count} />
            <AtomBox label="doubledAtom" sublabel="derived (count × 2)" value={doubled} dimmed />
            <div
              className="rounded-lg p-4 flex flex-col items-center justify-center gap-2 text-center"
              style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
            >
              <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>resetAtom</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>write-only action</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>no re-render on reads</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setCount(c => c + 1)}>+1</Button>
            <Button size="sm" intent="secondary" onClick={() => setCount(c => c - 1)}>-1</Button>
            <Button size="sm" intent="secondary" onClick={() => setCount(c => c + 10)}>+10</Button>
            <Button size="sm" intent="ghost" onClick={() => reset()}>Reset (write-only atom)</Button>
          </div>

          <div
            className="rounded-lg px-4 py-3 font-mono text-xs space-y-1"
            style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
          >
            <p style={{ color: "var(--text-muted)" }}>
              <span style={{ color: "var(--accent)" }}>counterAtom</span> = {count}
            </p>
            <p style={{ color: "var(--text-muted)" }}>
              <span style={{ color: "var(--accent)" }}>doubledAtom</span> = {doubled}
              <span className="ml-3" style={{ color: "var(--text-muted)" }}>← auto-derived, no useEffect</span>
            </p>
            <p style={{ color: "var(--text-muted)" }}>
              <span style={{ color: "var(--accent)" }}>resetAtom</span> → calls set(counterAtom, 0)
            </p>
          </div>
        </Card>
      </Section>
    </CourseLayout>
  );
}

function AtomBox({ label, sublabel, value, dimmed }: { label: string; sublabel: string; value: number; dimmed?: boolean }) {
  return (
    <div
      className="rounded-lg p-4 text-center space-y-1"
      style={{
        background: "var(--bg-hover)",
        border: `1px solid ${dimmed ? "var(--border)" : "var(--accent-border)"}`,
      }}
    >
      <p className="text-xs font-mono" style={{ color: dimmed ? "var(--text-muted)" : "var(--accent)" }}>{label}</p>
      <p className="text-4xl font-bold" style={{ color: "var(--text-strong)" }}>{value}</p>
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>{sublabel}</p>
    </div>
  );
}
