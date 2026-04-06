import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
  highlight?: number[];
}

export function CodeBlock({ code, title, className, highlight = [] }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={`rounded-xl overflow-hidden ${className ?? ""}`}
      style={{ border: "1px solid var(--border)" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{
          background: "var(--bg-elevated)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          {title && (
            <span className="text-xs font-mono ml-2" style={{ color: "var(--text-muted)" }}>
              {title}
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="text-xs px-2 py-1 rounded transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-strong)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-x-auto" style={{ background: "#000" }}>
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, i) => {
              const lineNum = i + 1;
              const isHighlighted = highlight.includes(lineNum);
              return (
                <tr
                  key={i}
                  style={
                    isHighlighted
                      ? { background: "color-mix(in oklch, var(--accent-bg) 60%, transparent)" }
                      : {}
                  }
                >
                  <td
                    className="select-none text-right pr-4 pl-4 py-0 font-mono text-xs w-8"
                    style={{
                      color: "var(--text-muted)",
                      borderRight: "1px solid var(--border-muted)",
                    }}
                  >
                    {lineNum}
                  </td>
                  <td
                    className="pl-4 pr-4 py-0 font-mono text-sm leading-6 whitespace-pre"
                    style={
                      isHighlighted
                        ? { borderLeft: "2px solid var(--accent)" }
                        : { borderLeft: "2px solid transparent" }
                    }
                  >
                    <ColorizedLine line={line} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ColorizedLine({ line }: { line: string }) {
  return (
    <span
      dangerouslySetInnerHTML={{ __html: colorize(line) }}
      style={{ color: "#e2e8f0" }}
    />
  );
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function colorize(line: string): string {
  if (line.trimStart().startsWith("//") || line.trimStart().startsWith("*") || line.trimStart().startsWith("/*")) {
    return `<span style="color:#4b5563;font-style:italic">${esc(line)}</span>`;
  }

  let result = esc(line);

  result = result.replace(
    /(`[^`]*`|"[^"]*"|'[^']*')/g,
    '<span style="color:#86efac">$1</span>'
  );

  result = result.replace(
    /\b(\d+(_\d+)*)\b/g,
    '<span style="color:#fb923c">$1</span>'
  );

  const keywords = [
    "const","let","var","function","return","export","import","from","type",
    "interface","extends","implements","class","new","if","else","for","while",
    "of","in","async","await","try","catch","throw","null","undefined","true",
    "false","void","as","default","typeof","keyof","readonly",
  ];
  keywords.forEach((kw) => {
    result = result.replace(
      new RegExp(`\\b(${kw})\\b`, "g"),
      '<span style="color:#c084fc">$1</span>'
    );
  });

  result = result.replace(
    /\b([A-Z][a-zA-Z0-9]*)\b/g,
    '<span style="color:#67e8f9">$1</span>'
  );

  result = result.replace(
    /(\?\?=?|&&|\|\||=>|\.\.\.|\?\.|\?\?)/g,
    '<span style="color:#f472b6">$1</span>'
  );

  return result;
}
