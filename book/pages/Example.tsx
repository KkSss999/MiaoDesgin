import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@vendlinc/vdc";
import type { PropRow } from "./types";

/** A live demo with its code folded underneath, as in a component book. */
export function Example({
  children,
  code,
  stage = "plain",
}: {
  children: ReactNode;
  code?: string;
  stage?: "plain" | "inset";
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    if (!code) return;
    void navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="bk-example">
      <div className="bk-stage" data-stage={stage}>
        {children}
      </div>
      {code ? (
        <div className="bk-code" data-open={open ? "" : undefined}>
          <div className="bk-code-bar">
            <span className="vdc-label">Code</span>
            <div className="bk-code-actions">
              <Button
                size="sm"
                variant="ghost"
                onClick={copy}
                icon={copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setOpen(!open)} aria-expanded={open}>
                {open ? "Collapse" : "Expand"}
              </Button>
            </div>
          </div>
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}

export function PropsTable({ rows }: { rows: readonly PropRow[] }) {
  return (
    <div className="bk-props" role="table" aria-label="Props">
      <div className="bk-props-row bk-props-head" role="row">
        <span role="columnheader">Prop</span>
        <span role="columnheader">Type</span>
        <span role="columnheader">Default</span>
        <span role="columnheader">Notes</span>
      </div>
      {rows.map((row) => (
        <div key={row.name} className="bk-props-row" role="row">
          <code role="cell">{row.name}</code>
          <code role="cell">{row.type}</code>
          <span role="cell" className="vdc-num">
            {row.fallback ?? "—"}
          </span>
          <span role="cell">{row.note}</span>
        </div>
      ))}
    </div>
  );
}
