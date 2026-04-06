import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CourseLayout, Section, Callout, Card, Code } from "../components/course/CourseLayout";
import { CodeBlock } from "../components/course/CodeBlock";
import { Button } from "../components/ui/Button";
import { UserSchema } from "../schemas/user.schema";

const CODE = `import { useQuery, useQueryClient } from "@tanstack/react-query";

async function fetchUser() {
  const res = await fetch("/api/user");
  if (!res.ok) throw new Error("Network error");  // throw = error state
  const json = await res.json();
  return UserSchema.parse(json.data);             // Zod validates here
}

function UserProfile() {
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["user"],         // unique cache key
    queryFn: fetchUser,         // called when cache is stale/empty
    staleTime: 30_000,          // data is "fresh" for 30s
    retry: 1,                   // retry once on failure
    refetchOnWindowFocus: true, // refetch when tab becomes active
  });

  if (isLoading) return <Spinner />;
  if (isError)   return <Error message={error.message} />;

  return <UserCard user={data} />;  // data is typed as User
}

// Invalidation: tell TanStack Query "this cache is stale now"
function UpdateButton() {
  const queryClient = useQueryClient();

  async function handleSave() {
    await saveToAPI({ name: "New Name" });
    queryClient.invalidateQueries({ queryKey: ["user"] }); // triggers refetch
  }
}

// Query keys can be arrays for granular invalidation
["user"]                     // all user data
["user", userId]             // specific user
["user", userId, "posts"]    // user's posts — also invalidated by ["user"]`;

async function fetchForDemo(fail: boolean) {
  if (fail) throw new Error("Simulated network error");
  const res = await fetch("/api/user");
  if (!res.ok) throw new Error("Server error");
  const json = await res.json();
  return UserSchema.parse(json.data);
}

export function TanstackQueryCourse() {
  const queryClient = useQueryClient();
  const [fail, setFail] = useState(false);

  const { data, isLoading, isError, error, isFetching, dataUpdatedAt } = useQuery({
    queryKey: ["demo-user", fail],
    queryFn: () => fetchForDemo(fail),
    staleTime: 10_000,
    retry: 0,
  });

  return (
    <CourseLayout
      title="TanStack Query — Server State"
      subtitle="Fetch, cache, synchronize and invalidate server data — zero boilerplate"
      tags={["react", "data-fetching", "cache", "tanstack"]}
    >
      <Section label="How it works" icon="🗺️">
        <Card className="space-y-5">
          {/* Lifecycle */}
          <div>
            <p className="text-sm font-semibold mb-3" style={{ color: "var(--text-strong)" }}>Query lifecycle</p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {[
                { label: "mount / key changes", dim: true },
                { label: "→", arrow: true },
                { label: "isLoading: true", accent: true },
                { label: "→", arrow: true },
                { label: "queryFn() called", accent: true },
                { label: "→", arrow: true },
                { label: "data cached ✓", good: true },
                { label: "or", arrow: true },
                { label: "error state ✗", bad: true },
              ].map((item, i) => (
                <span
                  key={i}
                  className={item.arrow ? "" : "px-2 py-1 rounded font-medium"}
                  style={
                    item.arrow   ? { color: "var(--text-muted)" }
                    : item.good  ? { background: "rgba(52,211,153,0.08)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }
                    : item.bad   ? { background: "rgba(248,113,113,0.08)", color: "#f87171", border: "1px solid rgba(248,113,113,0.2)" }
                    : item.accent ? { background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }
                    : { background: "var(--bg-hover)", color: "var(--text-muted)", border: "1px solid var(--border)" }
                  }
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Key terms */}
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            {[
              { term: "queryKey",            desc: "Unique cache ID. When it changes, query re-runs." },
              { term: "staleTime",           desc: "How long data is 'fresh'. After this, next mount triggers a background refetch." },
              { term: "isLoading",           desc: "True only on the very first fetch (no cached data yet)." },
              { term: "isFetching",          desc: "True whenever a request is in flight, even if cached data is showing." },
              { term: "invalidateQueries()", desc: "Marks cache as stale → triggers a background refetch on next render." },
              { term: "queryClient",         desc: "The global cache instance. Access it with useQueryClient()." },
            ].map(({ term, desc }) => (
              <div key={term} className="rounded-lg p-3" style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}>
                <Code>{term}</Code>
                <p className="mt-1" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </Card>

        <Callout type="key">
          TanStack Query manages <strong>server state</strong> — data that lives on a server and needs syncing. Zustand manages <strong>client state</strong> — data that only exists in the browser. You need both, and they play different roles.
        </Callout>
      </Section>

      <Section label="Code" icon="💻">
        <CodeBlock code={CODE} title="useUser.ts" highlight={[11, 12, 13, 14, 15, 16, 29, 30]} />
      </Section>

      <Section label="Interactive Demo" icon="🎮">
        <Card className="space-y-5">
          {/* Status pills */}
          <div className="flex flex-wrap gap-2">
            <StatusPill label="isLoading" active={isLoading} />
            <StatusPill label="isFetching" active={isFetching} />
            <StatusPill label="isError" active={isError} danger />
            <StatusPill label="hasData" active={!!data} good />
          </div>

          {/* Loading skeleton */}
          {isLoading && (
            <div className="animate-pulse flex gap-3">
              <div className="w-10 h-10 rounded-full" style={{ background: "var(--bg-hover)" }} />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-3 rounded w-1/3" style={{ background: "var(--bg-hover)" }} />
                <div className="h-2.5 rounded w-1/2" style={{ background: "var(--bg-hover)" }} />
              </div>
            </div>
          )}

          {/* Error */}
          {isError && (
            <div className="rounded-lg p-4" style={{ background: "rgba(248,113,113,0.05)", border: "1px solid rgba(248,113,113,0.2)" }}>
              <p className="text-sm font-semibold" style={{ color: "#f87171" }}>Query error</p>
              <p className="text-xs font-mono mt-1" style={{ color: "#f87171" }}>{String(error)}</p>
            </div>
          )}

          {/* Data */}
          {data && !isLoading && (
            <div
              className="flex items-center gap-3 p-4 rounded-lg"
              style={{ background: "var(--bg-hover)", border: "1px solid var(--border)" }}
            >
              <img src={data.avatar} alt={data.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold text-sm" style={{ color: "var(--text-strong)" }}>{data.name}</p>
                <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{data.email}</p>
              </div>
              {isFetching && (
                <span className="ml-auto text-xs animate-pulse" style={{ color: "var(--accent)" }}>Refreshing...</span>
              )}
            </div>
          )}

          {dataUpdatedAt > 0 && (
            <p className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
              Last updated: {new Date(dataUpdatedAt).toLocaleTimeString()}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <Button intent="danger" size="sm" onClick={() => setFail(true)} disabled={fail}>
              Simulate Error
            </Button>
            <Button intent="secondary" size="sm" onClick={() => setFail(false)} disabled={!fail}>
              Fix Error
            </Button>
            <Button
              intent="secondary"
              size="sm"
              onClick={() => queryClient.invalidateQueries({ queryKey: ["demo-user"] })}
            >
              Invalidate → Force Refetch
            </Button>
          </div>
        </Card>
      </Section>
    </CourseLayout>
  );
}

function StatusPill({ label, active, danger, good }: { label: string; active: boolean; danger?: boolean; good?: boolean }) {
  const activeStyle = danger
    ? { background: "rgba(248,113,113,0.1)", color: "#f87171", border: "1px solid rgba(248,113,113,0.25)" }
    : good
    ? { background: "rgba(52,211,153,0.1)", color: "#34d399", border: "1px solid rgba(52,211,153,0.25)" }
    : { background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" };

  const inactiveStyle = { background: "var(--bg-hover)", color: "var(--text-muted)", border: "1px solid var(--border)" };

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium"
      style={active ? activeStyle : inactiveStyle}
    >
      <div className={`w-1.5 h-1.5 rounded-full ${active ? "animate-pulse" : ""}`} style={{ background: "currentColor" }} />
      {label}: {active ? "true" : "false"}
    </div>
  );
}
