import { useState } from "react";
import { z } from "zod";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { fetchBadUser } from "../hooks/useUser";
import { useUserStore } from "../store/userStore";
import { UserSchema } from "../schemas/user.schema";

const SCHEMA_CODE = `import { z } from "zod";

// 1. Define the schema — this is your "contract"
const UserSchema = z.object({
  id:               z.string().uuid(),
  name:             z.string().min(2).max(50),
  email:            z.string().email(),
  role:             z.enum(["student", "instructor", "admin"]),
  avatar:           z.string().url(),
  enrolledCourses:  z.array(z.string()),
  bio:              z.string().optional(),
  createdAt:        z.string().datetime(),
});

// 2. TypeScript type is INFERRED from the schema — no duplication
type User = z.infer<typeof UserSchema>;

// 3a. .parse() — throws ZodError if invalid
const user = UserSchema.parse(apiResponse);

// 3b. .safeParse() — never throws, returns success/error object
const result = UserSchema.safeParse(apiResponse);
if (result.success) {
  console.log(result.data.email); // fully typed!
} else {
  console.log(result.error.issues); // array of ZodIssue
}

// ── Server validates before sending ──────────────────────────
userRoutes.get("/", (c) => {
  const parsed = UserSchema.parse(fakeUsers[0]); // throws if bad
  return c.json({ data: parsed });
});

// ── Client validates after receiving ─────────────────────────
async function fetchUser() {
  const json = await fetch("/api/user").then(r => r.json());
  return UserSchema.parse(json.data); // TanStack Query catches ZodError
}`;

export function ZodCourse() {
  const { currentUser } = useUserStore();
  const [parseResult, setParseResult] = useState<{ success: boolean; data?: unknown; errors?: z.ZodIssue[] } | null>(null);
  const [badResult, setBadResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("alex@example.com");
  const emailResult = z.string().email().safeParse(email);

  async function testBadData() {
    setLoading(true);
    setBadResult(null);
    try {
      await fetchBadUser();
    } catch (err) {
      setBadResult(err instanceof z.ZodError
        ? JSON.stringify(err.issues, null, 2)
        : String(err)
      );
    } finally {
      setLoading(false);
    }
  }

  function testGoodData() {
    if (!currentUser) return;
    const result = UserSchema.safeParse(currentUser);
    setParseResult(result.success
      ? { success: true, data: result.data }
      : { success: false, errors: result.error.issues }
    );
  }

  return (
    <CourseLayout
      title="Zod — Runtime Schema Validation"
      subtitle="Define data contracts and validate at runtime with automatic TypeScript types"
      tags={["typescript", "validation", "zod"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          {/* Flow */}
          <div className="flex flex-wrap items-center gap-2 text-sm font-mono">
            {[
              "API Response",
              "→",
              "UserSchema.parse()",
              "→",
              "Valid: typed User",
              "or",
              "ZodError thrown",
            ].map((item, i) => {
              const isArrow = item === "→" || item === "or";
              const isGood = item === "Valid: typed User";
              const isBad = item === "ZodError thrown";
              return (
                <span
                  key={i}
                  className={isArrow ? "" : "px-2.5 py-1 rounded-lg font-medium"}
                  style={
                    isArrow ? { color: "var(--text-muted)" }
                    : isGood ? { background: "rgba(52,211,153,0.08)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }
                    : isBad  ? { background: "rgba(248,113,113,0.08)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }
                    : { background: "var(--bg-hover)", color: "var(--text)", border: "1px solid var(--border)" }
                  }
                >
                  {item}
                </span>
              );
            })}
          </div>

          {/* Three pillars */}
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            {[
              { step: "1. Schema", sub: "z.object({ ... })", desc: "Describes shape and validation rules" },
              { step: "2. Type",   sub: "z.infer<typeof Schema>", desc: "TypeScript type, automatically derived" },
              { step: "3. Parse",  sub: ".parse() / .safeParse()", desc: "Runtime enforcement at any boundary" },
            ].map(({ step, sub, desc }) => (
              <div
                key={step}
                className="rounded-lg p-4 space-y-1"
                style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
              >
                <p className="font-semibold text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{step}</p>
                <p className="font-mono text-xs" style={{ color: "var(--accent)" }}>{sub}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </Card>

        <Callout type="key">
          <strong>One source of truth:</strong> you write the schema once — Zod gives you the TypeScript type <em>and</em> runtime validation. No separate interface + validator function.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={SCHEMA_CODE} title="user.schema.ts" highlight={[15, 16, 19, 22, 23, 24]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <div className="space-y-4">
          {/* Live email validation */}
          <Card className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>Live <Code>safeParse</Code> — type an email</p>
            <div className="flex gap-3">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none"
                style={{
                  background: "var(--bg-hover)",
                  border: `1px solid ${emailResult.success ? "var(--accent-border)" : "rgba(248,113,113,0.4)"}`,
                  color: "var(--text-strong)",
                }}
                placeholder="type an email..."
              />
              <span
                className="px-3 py-2 rounded-lg text-sm font-semibold shrink-0"
                style={emailResult.success
                  ? { background: "rgba(52,211,153,0.08)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }
                  : { background: "rgba(248,113,113,0.08)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }
                }
              >
                {emailResult.success ? "✓ Valid" : "✗ Invalid"}
              </span>
            </div>
            {!emailResult.success && (
              <p className="text-xs font-mono" style={{ color: "#f87171" }}>
                {emailResult.error.issues[0]?.message}
              </p>
            )}
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>z.string().email().safeParse(email)</p>
          </Card>

          {/* Test good data */}
          <Card className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>
              Test: parse the current user (valid data from server)
            </p>
            <Button onClick={testGoodData} intent="secondary" size="sm" disabled={!currentUser}>
              Run UserSchema.safeParse(currentUser)
            </Button>
            {parseResult && (
              <pre
                className="rounded-lg p-3 text-xs font-mono overflow-auto max-h-48"
                style={{
                  background: parseResult.success ? "rgba(52,211,153,0.05)" : "rgba(248,113,113,0.05)",
                  border: `1px solid ${parseResult.success ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`,
                  color: parseResult.success ? "#34d399" : "#f87171",
                }}
              >
                {parseResult.success
                  ? `✓ Passed!\n${JSON.stringify(parseResult.data, null, 2)}`
                  : `✗ Failed\n${JSON.stringify(parseResult.errors, null, 2)}`}
              </pre>
            )}
          </Card>

          {/* Test bad data */}
          <Card className="space-y-3">
            <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>
              Test: fetch malformed data — watch Zod catch it
            </p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              Calls <Code>/api/user/bad/data</Code> which intentionally skips server-side Zod validation
            </p>
            <Button onClick={testBadData} intent="danger" size="sm" disabled={loading}>
              {loading ? "Fetching..." : "Fetch Bad Data → See ZodError"}
            </Button>
            {badResult && (
              <pre
                className="rounded-lg p-3 text-xs font-mono overflow-auto max-h-64"
                style={{ background: "rgba(248,113,113,0.05)", border: "1px solid rgba(248,113,113,0.2)", color: "#f87171" }}
              >
                {badResult}
              </pre>
            )}
          </Card>
        </div>
      </Section>
    </CourseLayout>
  );
}
