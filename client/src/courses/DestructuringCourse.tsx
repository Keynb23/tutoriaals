import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";

const CODE = `// ── Object Destructuring ────────────────────────────────────
const user = { id: 1, name: "Alex", role: "student", age: 25 };

// Pull values by key name
const { name, role } = user;

// Rename while destructuring (key: alias)
const { name: displayName, role: userRole } = user;

// Default values (applied when key is missing/undefined)
const { name: n, bio = "No bio yet" } = user;

// Nested
const config = { db: { host: "localhost", port: 5432 } };
const { db: { host, port } } = config;

// ── Array Destructuring ──────────────────────────────────────
const colors = ["red", "green", "blue"];

const [first, second, third] = colors;   // by position
const [primary, , accent] = colors;      // skip index 1

// React hooks use this:
const [count, setCount] = useState(0);
const { data, isLoading, error } = useQuery({...});

// ── Rest & Spread ────────────────────────────────────────────
const { id, ...rest } = user;                        // rest = { name, role, age }

const updated = { ...user, role: "instructor" };     // override one key
const merged  = { ...config.db, ssl: true };         // add new key

const nums     = [1, 2, 3];
const extended = [...nums, 4, 5];                    // [1, 2, 3, 4, 5]
const copy     = [...nums];                          // shallow copy

// ── Function parameter destructuring ────────────────────────
function greet({ name, role = "student" }: { name: string; role?: string }) {
  return \`Hello \${name}, you're a \${role}\`;
}`;

const user = { id: 1, name: "Alex Rivera", role: "student", age: 25, bio: undefined as string | undefined };
const { id, ...rest } = user;
const { name, role, bio = "No bio yet" } = user;

export function DestructuringCourse() {
  return (
    <CourseLayout
      title="Destructuring & Spread"
      subtitle="Unpack arrays/objects and compose data structures elegantly"
      tags={["javascript", "es6", "syntax"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-6">
          {/* Object destructuring visual */}
          <div className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>Object destructuring</p>
            <div className="flex flex-wrap items-start gap-6 font-mono text-sm">
              <div className="rounded-lg p-3 space-y-1 text-xs" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>source object</p>
                {Object.entries(user).map(([k, v]) => (
                  <p key={k}>
                    <span style={{ color: "var(--accent)" }}>{k}</span>
                    <span style={{ color: "var(--text-muted)" }}>: </span>
                    <span style={{ color: "var(--text)" }}>"{String(v)}"</span>
                  </p>
                ))}
              </div>

              <div className="flex items-center self-center">
                <span className="text-2xl" style={{ color: "var(--accent)" }}>⇒</span>
              </div>

              <div className="rounded-lg p-3 space-y-1 text-xs" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>const {"{ name, role, bio = 'No bio' }"} = user</p>
                <p><span style={{ color: "var(--accent)" }}>name</span><span style={{ color: "var(--text-muted)" }}> = </span><span style={{ color: "var(--text)" }}>"{name}"</span></p>
                <p><span style={{ color: "var(--accent)" }}>role</span><span style={{ color: "var(--text-muted)" }}> = </span><span style={{ color: "var(--text)" }}>"{role}"</span></p>
                <p>
                  <span style={{ color: "var(--accent)" }}>bio</span>
                  <span style={{ color: "var(--text-muted)" }}> = </span>
                  <span style={{ color: "var(--text)" }}>"{bio}"</span>
                  <span className="ml-2 text-xs" style={{ color: "var(--text-muted)" }}>(default applied)</span>
                </p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          {/* Rest operator */}
          <div className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>Rest operator <Code>...</Code></p>
            <div className="flex flex-wrap items-start gap-6 font-mono text-xs">
              <div className="rounded-lg p-3" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="mb-2" style={{ color: "var(--text-muted)" }}>const {"{ id, ...rest }"} = user</p>
                <p><span style={{ color: "#f87171" }}>id</span><span style={{ color: "var(--text-muted)" }}> extracted separately</span></p>
              </div>
              <span className="self-center text-2xl" style={{ color: "var(--accent)" }}>⇒</span>
              <div className="rounded-lg p-3 space-y-1" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="mb-2" style={{ color: "var(--text-muted)" }}>rest contains everything else</p>
                {Object.entries(rest).map(([k, v]) => (
                  <p key={k}>
                    <span style={{ color: "var(--accent)" }}>{k}</span>
                    <span style={{ color: "var(--text-muted)" }}>: </span>
                    <span style={{ color: "var(--text)" }}>"{String(v)}"</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Callout type="tip">
          You use destructuring constantly without thinking about it: <Code>{"const { data, isLoading } = useQuery(...)"}</Code>, <Code>{"const [count, setCount] = useState(0)"}</Code>, every function parameter in modern React.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="destructuring.ts" highlight={[5, 8, 11, 26, 27, 31, 34]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card>
          <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>Live results from the user object above:</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "const { name } = user", result: name },
              { label: "const { role } = user", result: role },
              { label: "const { bio = 'No bio' } = user", result: bio },
              { label: "const { id } = user", result: String(id) },
              { label: "const { id, ...rest } = user\nObject.keys(rest)", result: Object.keys(rest).join(", ") },
              { label: "{ ...user, role: 'admin' }.role", result: ({ ...user, role: "admin" }).role },
            ].map(({ label, result }) => (
              <div
                key={label}
                className="rounded-lg p-3"
                style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-mono mb-2 whitespace-pre" style={{ color: "var(--text-muted)" }}>{label}</p>
                <p className="text-base font-bold font-mono" style={{ color: "var(--accent)" }}>"{result}"</p>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </CourseLayout>
  );
}
