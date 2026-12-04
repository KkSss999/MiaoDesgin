import type { ComponentProps } from "react";
import { BookOpen, ChevronDown } from "lucide-react";
import { cx } from "../../cx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

export function Sources({ className, ...rest }: ComponentProps<typeof Collapsible>) {
  return <Collapsible {...rest} className={cx("vdc-sources", className)} />;
}

export type SourcesTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  /** How many sources the list holds. */
  count: number;
};

export function SourcesTrigger({ count, className, children, ...rest }: SourcesTriggerProps) {
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-sources-trigger", className)}>
      {children ?? (
        <>
          <span>
            Used {count} {count === 1 ? "source" : "sources"}
          </span>
          <ChevronDown className="vdc-ai-chevron" aria-hidden="true" />
        </>
      )}
    </CollapsibleTrigger>
  );
}

export function SourcesContent({ className, ...rest }: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-sources-content", className)} />;
}

export function Source({ href, title, className, children, ...rest }: ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noreferrer"
      {...rest}
      href={href}
      className={cx("vdc-source", className)}
    >
      {children ?? (
        <>
          <BookOpen aria-hidden="true" />
          <span className="vdc-source-title">{title}</span>
        </>
      )}
    </a>
  );
}
