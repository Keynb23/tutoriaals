import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { useUserStore } from "../store/userStore";
import { useThemeStore } from "../store/themeStore";
import { useUser } from "../hooks/useUser";
import { ColorWheelPopover } from "../components/ui/ColorWheel";

const COURSES = [
  { slug: "nullish",         label: "?? Nullish",      emoji: "❓" },
  { slug: "destructuring",   label: "{ } Destructure", emoji: "📦" },
  { slug: "truthy-falsy",    label: "! Truthy/Falsy",  emoji: "⚡" },
  { slug: "zod",             label: "Zod",             emoji: "🛡️" },
  { slug: "tanstack-query",  label: "TanStack Query",  emoji: "🔄" },
  { slug: "zustand",         label: "Zustand",         emoji: "🐻" },
  { slug: "jotai",           label: "Jotai",           emoji: "⚛️" },
  { slug: "react-hook-form", label: "Forms",           emoji: "📝" },
  { slug: "cva",             label: "CVA",             emoji: "🎨" },
  { slug: "tanstack-router", label: "Router",          emoji: "🗺️" },
] as const;

function RootComponent() {
  useUser();
  const { currentUser, isAuthenticated, clearUser } = useUserStore();
  const { mode, toggleMode, accent } = useThemeStore();
  const [colorWheelOpen, setColorWheelOpen] = useState(false);

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--bg)", color: "var(--text-strong)" }}
    >
      {/* ── Header ── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-sm"
        style={{
          borderBottom: "1px solid var(--border)",
          background: "color-mix(in oklch, var(--bg-surface) 85%, transparent)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-xl">📚</span>
            <span className="font-bold text-base tracking-tight" style={{ color: "var(--text-strong)" }}>
              JS/TS{" "}
              <span style={{ color: "var(--accent)" }}>Tutorials</span>
            </span>
          </div>

          {/* Right side: user + controls */}
          <div className="flex items-center gap-2">
            {/* User */}
            {isAuthenticated && currentUser ? (
              <>
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full ring-2"
                  style={{ ringColor: "var(--accent)" }}
                />
                <span
                  className="text-sm font-medium hidden sm:block"
                  style={{ color: "var(--text-strong)" }}
                >
                  {currentUser?.name ?? "Guest"}
                </span>
                <RoleBadge role={currentUser.role} />
                <button
                  onClick={clearUser}
                  className="text-xs px-2 py-1 rounded-md transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  Logout
                </button>
              </>
            ) : (
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                Loading user...
              </span>
            )}

            {/* Divider */}
            <div className="w-px h-5 mx-1" style={{ background: "var(--border)" }} />

            {/* Theme toggle */}
            <button
              onClick={toggleMode}
              title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors text-base"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--bg-hover)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-strong)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
              }}
            >
              {mode === "dark" ? "☀️" : "🌙"}
            </button>

            {/* Color wheel trigger */}
            <div className="relative">
              <button
                onClick={() => setColorWheelOpen((o) => !o)}
                title="Change accent color"
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: colorWheelOpen ? "var(--bg-hover)" : "transparent" }}
                onMouseEnter={(e) => {
                  if (!colorWheelOpen)
                    (e.currentTarget as HTMLElement).style.background = "var(--bg-hover)";
                }}
                onMouseLeave={(e) => {
                  if (!colorWheelOpen)
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                {/* Mini accent swatch */}
                <span
                  className="w-4 h-4 rounded-full ring-2 ring-offset-1"
                  style={{
                    background: `oklch(0.72 ${accent.c} ${accent.h})`,
                    ringColor: "var(--border)",
                    ringOffsetColor: "var(--bg)",
                  }}
                />
              </button>
              {colorWheelOpen && (
                <ColorWheelPopover onClose={() => setColorWheelOpen(false)} />
              )}
            </div>
          </div>
        </div>

        {/* ── Navigation Tabs ── */}
        <nav
          className="max-w-7xl mx-auto px-4 flex overflow-x-auto"
          role="tablist"
          aria-label="Course navigation"
          style={{ gap: "2px" }}
        >
          {COURSES.map((course) => (
            <Link
              key={course.slug}
              to="/courses/$slug"
              params={{ slug: course.slug }}
              role="tab"
              style={{
                color: "var(--text-muted)",
                borderBottom: "2px solid transparent",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
              className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium transition-colors hover:text-[var(--text-strong)]"
              activeProps={{
                style: {
                  color: "var(--accent)",
                  borderBottom: `2px solid var(--accent)`,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                },
                className: "flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium transition-colors",
              }}
            >
              <span>{course.emoji}</span>
              <span>{course.label}</span>
            </Link>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-semibold hidden sm:inline"
      style={{
        background: "var(--accent-bg)",
        color: "var(--accent)",
        border: "1px solid var(--accent-border)",
      }}
    >
      {role}
    </span>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
