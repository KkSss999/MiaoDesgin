import type { ReactNode } from "react";

export type PropRow = { name: string; type: string; fallback?: string; note: string };

export type DocSection = {
  id: string;
  title: string;
  note?: ReactNode;
  demo: ReactNode;
  /** Usage shown under the demo. Sections without code render the demo as is. */
  code?: string;
  /** Stage background: `plain` for components, `inset` for pieces that need a tinted floor. */
  stage?: "plain" | "inset";
};

export type Doc = {
  id: string;
  /** The sidebar section. Order is set in `book/Preview.tsx`. */
  group: string;
  title: string;
  intro: string;
  sections: DocSection[];
  props?: PropRow[];
};
