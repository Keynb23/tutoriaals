import { useRef, useCallback, useEffect, useState } from "react";
import { useThemeStore, type AccentColor } from "../../store/themeStore";

// Size of the wheel canvas
const SIZE = 160;
const RADIUS = SIZE / 2;
const INNER_RADIUS = 38; // hole in the middle

interface Props {
  onClose: () => void;
}

export function ColorWheelPopover({ onClose }: Props) {
  const { accent, setAccent, mode } = useThemeStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragging = useRef(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Draw the wheel once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    drawWheel(ctx, SIZE, RADIUS, INNER_RADIUS, mode);
  }, [mode]);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const pickColor = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current!;
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      const x = clientX - rect.left - RADIUS;
      const y = clientY - rect.top - RADIUS;
      const dist = Math.sqrt(x * x + y * y);

      // Ignore clicks inside the hole or outside the wheel
      if (dist < INNER_RADIUS || dist > RADIUS) return;

      // Hue from angle
      const angle = Math.atan2(y, x);
      const h = ((angle * 180) / Math.PI + 360) % 360;

      // Chroma from radial position (inner = low chroma, outer = high chroma)
      const t = (dist - INNER_RADIUS) / (RADIUS - INNER_RADIUS);
      const c = 0.05 + t * 0.28;

      setAccent({ h: Math.round(h), c: parseFloat(c.toFixed(3)) });
    },
    [setAccent]
  );

  // Current dot position on wheel
  const dotAngle = (accent.h * Math.PI) / 180;
  const dotDist = INNER_RADIUS + ((accent.c - 0.05) / 0.28) * (RADIUS - INNER_RADIUS);
  const dotX = RADIUS + Math.cos(dotAngle) * dotDist;
  const dotY = RADIUS + Math.sin(dotAngle) * dotDist;

  const accentCss = `oklch(0.72 ${accent.c} ${accent.h})`;

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 top-full mt-2 z-50 rounded-2xl border shadow-2xl p-4 w-56"
      style={{
        background: "var(--bg-elevated)",
        borderColor: "var(--border)",
        boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
      }}
    >
      <p className="text-xs font-semibold mb-3" style={{ color: "var(--text-muted)" }}>
        Accent Color
      </p>

      {/* Color wheel */}
      <div className="relative mx-auto" style={{ width: SIZE, height: SIZE }}>
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="rounded-full cursor-crosshair touch-none"
          onMouseDown={(e) => { dragging.current = true; pickColor(e); }}
          onMouseMove={(e) => { if (dragging.current) pickColor(e); }}
          onMouseUp={() => { dragging.current = false; }}
          onMouseLeave={() => { dragging.current = false; }}
          onTouchStart={(e) => { dragging.current = true; pickColor(e); }}
          onTouchMove={(e) => { if (dragging.current) pickColor(e); }}
          onTouchEnd={() => { dragging.current = false; }}
        />
        {/* Indicator dot */}
        <div
          className="absolute w-4 h-4 rounded-full border-2 border-white pointer-events-none shadow-lg"
          style={{
            left: dotX - 8,
            top: dotY - 8,
            background: accentCss,
            boxShadow: `0 0 0 1px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.5)`,
          }}
        />
        {/* Center hole — shows current accent */}
        <div
          className="absolute rounded-full border-2 pointer-events-none"
          style={{
            width: INNER_RADIUS * 2 - 4,
            height: INNER_RADIUS * 2 - 4,
            left: RADIUS - INNER_RADIUS + 2,
            top: RADIUS - INNER_RADIUS + 2,
            background: accentCss,
            borderColor: "var(--border)",
          }}
        />
      </div>

      {/* oklch values */}
      <div
        className="mt-3 rounded-lg px-3 py-2 text-xs font-mono"
        style={{ background: "var(--bg-surface)", color: "var(--text-muted)" }}
      >
        <span style={{ color: "var(--accent)" }}>oklch</span>
        {"(0.72 "}
        <span style={{ color: "var(--text-strong)" }}>{accent.c.toFixed(3)}</span>
        {" "}
        <span style={{ color: "var(--text-strong)" }}>{accent.h}°</span>
        {")"}
      </div>

      {/* Preset swatches */}
      <div className="mt-3">
        <p className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>Presets</p>
        <div className="flex gap-2 flex-wrap">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              title={p.label}
              onClick={() => setAccent(p)}
              className="w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none"
              style={{
                background: `oklch(0.72 ${p.c} ${p.h})`,
                borderColor:
                  accent.h === p.h && Math.abs(accent.c - p.c) < 0.01
                    ? "var(--text-strong)"
                    : "transparent",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const PRESETS: (AccentColor & { label: string })[] = [
  { h: 280, c: 0.22, label: "Violet" },
  { h: 250, c: 0.24, label: "Indigo" },
  { h: 210, c: 0.20, label: "Blue" },
  { h: 180, c: 0.18, label: "Cyan" },
  { h: 155, c: 0.20, label: "Emerald" },
  { h: 80,  c: 0.22, label: "Lime" },
  { h: 35,  c: 0.24, label: "Orange" },
  { h: 15,  c: 0.24, label: "Red" },
  { h: 340, c: 0.22, label: "Pink" },
  { h: 0,   c: 0.00, label: "Neutral" },
];

function drawWheel(
  ctx: CanvasRenderingContext2D,
  size: number,
  radius: number,
  innerRadius: number,
  mode: "dark" | "light"
) {
  ctx.clearRect(0, 0, size, size);

  const steps = 360;
  for (let i = 0; i < steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const nextAngle = ((i + 1) / steps) * Math.PI * 2;
    const hue = i;

    // Gradient from low chroma (inner) to high chroma (outer)
    const gradient = ctx.createRadialGradient(radius, radius, innerRadius, radius, radius, radius);
    gradient.addColorStop(0, `oklch(${mode === "dark" ? 0.65 : 0.55} 0.05 ${hue})`);
    gradient.addColorStop(1, `oklch(${mode === "dark" ? 0.65 : 0.55} 0.33 ${hue})`);

    ctx.beginPath();
    ctx.moveTo(radius, radius);
    ctx.arc(radius, radius, radius, angle, nextAngle);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  }

  // Cut out the inner circle
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(radius, radius, innerRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
}
