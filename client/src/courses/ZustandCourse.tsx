import { useState } from "react";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { useUserStore } from "../store/userStore";
import type { User } from "../schemas/user.schema";

const CODE = `import { create } from "zustand";

interface UserStore {
  currentUser: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
}

// create() returns a hook — call it from any component
export const useUserStore = create<UserStore>((set) => ({
  currentUser: null,
  isAuthenticated: false,

  // set() does a shallow merge (like setState in class components)
  setUser: (user) => set({ currentUser: user, isAuthenticated: true }),
  clearUser: () => set({ currentUser: null, isAuthenticated: false }),
}));

// ── Usage: no Provider, no prop drilling ─────────────────────
function Header() {
  // Selector: this component only re-renders when currentUser changes
  const currentUser = useUserStore((s) => s.currentUser);
  return <div>{currentUser?.name ?? "Guest"}</div>;
}

function Sidebar() {
  // Different selector — independent subscription
  const isAuthenticated = useUserStore((s) => s.isAuthenticated);
  return <div>{isAuthenticated ? "Logged in" : "Guest"}</div>;
}

function LoginButton() {
  const setUser = useUserStore((s) => s.setUser);
  return <button onClick={() => setUser(user)}>Login</button>;
}`;

const DEMO_USER: User = {
  id: "550e8400-e29b-41d4-a716-446655440099",
  name: "Demo User",
  email: "demo@zustand.dev",
  role: "instructor",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Demo",
  enrolledCourses: ["zustand", "jotai"],
  completedCourses: ["nullish"],
  createdAt: new Date().toISOString(),
  bio: "Demonstrating Zustand global state",
};

export function ZustandCourse() {
  const { currentUser, isAuthenticated, setUser, clearUser } = useUserStore();
  const [actionCount, setActionCount] = useState(0);

  function login() { setUser(DEMO_USER); setActionCount(c => c + 1); }
  function logout() { clearUser(); setActionCount(c => c + 1); }

  return (
    <CourseLayout
      title="Zustand — Global Client State"
      subtitle="A global store with no providers, no boilerplate, full TypeScript"
      tags={["react", "state", "zustand"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            {[
              { title: "Store (singleton)", sub: "create<Store>()", desc: "Created once, lives outside the React tree. Every component can subscribe." },
              { title: "Hook (per component)", sub: "useUserStore(s => s.user)", desc: "Selector-based — only re-renders when the selected slice changes." },
              { title: "Actions (mutations)", sub: "set({ ... })", desc: "Functions inside the store that call set(). No reducers, no dispatch." },
            ].map(({ title, sub, desc }) => (
              <div key={title} className="rounded-lg p-4 space-y-2" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <p className="font-semibold text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{title}</p>
                <Code>{sub}</Code>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border)" }} />

          <div className="text-xs space-y-1" style={{ color: "var(--text-muted)" }}>
            <p className="font-semibold mb-2" style={{ color: "var(--text)" }}>vs React Context</p>
            <p>✗ Context re-renders <em>all</em> consumers on any state change</p>
            <p>✗ Context requires a Provider wrapper around the tree</p>
            <p>✓ Zustand uses selectors — only subscribed components re-render</p>
            <p>✓ Zustand works outside React (in event handlers, utilities)</p>
          </div>
        </Card>

        <Callout type="tip">
          The store in this demo <em>is the same store</em> powering the app header above. Login here and watch the header update — that's global state with zero prop drilling.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="userStore.ts" highlight={[11, 16, 17, 22, 28, 33, 37]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-5">
          <p className="text-sm font-semibold" style={{ color: "var(--text-strong)" }}>Live store state</p>

          <pre
            className="rounded-lg p-4 text-xs font-mono overflow-auto"
            style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
          >
{JSON.stringify({
  isAuthenticated,
  currentUser: currentUser
    ? { name: currentUser.name, email: currentUser.email, role: currentUser.role }
    : null,
}, null, 2)}
          </pre>

          <div className="flex flex-wrap gap-2">
            <Button intent="primary" size="sm" onClick={login}>Login as Demo User</Button>
            <Button intent="secondary" size="sm" onClick={logout}>Logout</Button>
          </div>

          {isAuthenticated && currentUser && (
            <div
              className="rounded-lg px-4 py-3 text-sm"
              style={{ background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--text)" }}
            >
              ✓ Check the <strong>header</strong> — same store, different component, updated automatically.
            </div>
          )}

          <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            Actions fired this session: <span style={{ color: "var(--accent)" }}>{actionCount}</span>
          </p>
        </Card>
      </Section>
    </CourseLayout>
  );
}
