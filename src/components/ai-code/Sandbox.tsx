import type { ComponentProps } from "react";
import { ChevronDown, Code2 } from "lucide-react";
import { cx } from "../../cx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../nav/Tabs";

/** Tool part states, named as in the AI SDK. Defined here so the package needs no `ai` import. */
export type SandboxState =
  | "input-streaming"
  | "input-available"
  | "approval-requested"
  | "approval-responded"
  | "output-available"
  | "output-error"
  | "output-denied";

export const sandboxStateLabel: Record<SandboxState, string> = {
  "input-streaming": "Pending",
  "input-available": "Running",
  "approval-requested": "Awaiting approval",
  "approval-responded": "Responded",
  "output-available": "Completed",
  "output-error": "Error",
  "output-denied": "Denied",
};

const sandboxStateKind: Record<
  SandboxState,
  "running" | "waiting" | "done" | "failed" | "unknown"
> = {
  "input-streaming": "unknown",
  "input-available": "running",
  "approval-requested": "waiting",
  "approval-responded": "waiting",
  "output-available": "done",
  "output-error": "failed",
  "output-denied": "failed",
};

/** A collapsible frame for generated code and its output. Open by default. */
export function Sandbox({
  className,
  defaultOpen = true,
  ...rest
}: ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      {...rest}
      className={cx("vdc-sandbox vdc-solid-2", className)}
    />
  );
}

export type SandboxHeaderProps = ComponentProps<typeof CollapsibleTrigger> & {
  title?: string;
  state: SandboxState;
};

export function SandboxHeader({ title, state, className, children, ...rest }: SandboxHeaderProps) {
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-sandbox-header", className)}>
      <Code2 className="vdc-sandbox-icon" aria-hidden="true" />
      <span className="vdc-sandbox-title">{title ?? children ?? "Sandbox"}</span>
      <span className="vdc-sandbox-state" data-state-kind={sandboxStateKind[state]}>
        <span className="vdc-sandbox-dot" aria-hidden="true" />
        {sandboxStateLabel[state]}
      </span>
      <ChevronDown className="vdc-sandbox-chevron" aria-hidden="true" />
    </CollapsibleTrigger>
  );
}

export function SandboxContent({ className, ...rest }: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-sandbox-content", className)} />;
}

export function SandboxTabs({ className, ...rest }: ComponentProps<typeof Tabs>) {
  return <Tabs {...rest} className={cx("vdc-sandbox-tabs", className)} />;
}

export function SandboxTabsBar({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sandbox-tabs-bar", className)} />;
}

export function SandboxTabsList({ variant = "line", ...rest }: ComponentProps<typeof TabsList>) {
  return <TabsList variant={variant} {...rest} />;
}

export const SandboxTabsTrigger = TabsTrigger;

export function SandboxTabContent({ className, ...rest }: ComponentProps<typeof TabsContent>) {
  return <TabsContent {...rest} className={cx("vdc-sandbox-tab-content", className)} />;
}
