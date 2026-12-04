import type { ComponentProps, ReactNode } from "react";
import {
  Check,
  ChevronDown,
  CircleDashed,
  CircleX,
  Clock,
  Loader,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { cx } from "../../cx";
import { Badge } from "../feedback/Badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";
import type { ToolState } from "./types";

export function Tool({ className, ...rest }: ComponentProps<typeof Collapsible>) {
  return <Collapsible {...rest} className={cx("vdc-tool", className)} />;
}

const statusLabels: Record<ToolState, string> = {
  "input-streaming": "Pending",
  "input-available": "Running",
  "approval-requested": "Awaiting Approval",
  "approval-responded": "Responded",
  "output-available": "Completed",
  "output-error": "Error",
  "output-denied": "Denied",
};

const statusIcons: Record<ToolState, ReactNode> = {
  "input-streaming": <CircleDashed aria-hidden="true" />,
  "input-available": <Loader aria-hidden="true" />,
  "approval-requested": <Clock aria-hidden="true" />,
  "approval-responded": <ShieldCheck aria-hidden="true" />,
  "output-available": <Check aria-hidden="true" />,
  "output-error": <CircleX aria-hidden="true" />,
  "output-denied": <CircleX aria-hidden="true" />,
};

/** The state badge used in the tool header. */
export function getStatusBadge(state: ToolState) {
  const failed = state === "output-error" || state === "output-denied";
  return (
    <Badge variant={failed ? "destructive" : "secondary"} data-tool-state={state}>
      {statusIcons[state]}
      {statusLabels[state]}
    </Badge>
  );
}

export type ToolHeaderProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "title" | "type"> & {
  title?: string;
  /** `tool-<name>` or `dynamic-tool`. */
  type: `tool-${string}` | "dynamic-tool";
  state: ToolState;
  /** The name for a `dynamic-tool` part. */
  toolName?: string;
};

export function ToolHeader({ title, type, state, toolName, className, ...rest }: ToolHeaderProps) {
  const derived = type === "dynamic-tool" ? toolName : type.split("-").slice(1).join("-");
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-tool-header", className)}>
      <Wrench aria-hidden="true" />
      <span className="vdc-tool-name">{title ?? derived}</span>
      {getStatusBadge(state)}
      <ChevronDown className="vdc-ai-chevron" aria-hidden="true" />
    </CollapsibleTrigger>
  );
}

export function ToolContent({ className, ...rest }: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-tool-content", className)} />;
}

export type ToolInputProps = ComponentProps<"div"> & { input: unknown };

export function ToolInput({ input, className, ...rest }: ToolInputProps) {
  return (
    <div {...rest} className={cx("vdc-tool-section", className)}>
      <h4 className="vdc-tool-section-title">Parameters</h4>
      <pre className="vdc-tool-code vdc-sunken">{JSON.stringify(input, null, 2)}</pre>
    </div>
  );
}

export type ToolOutputProps = ComponentProps<"div"> & {
  output?: ReactNode;
  errorText?: string;
};

export function ToolOutput({ output, errorText, className, ...rest }: ToolOutputProps) {
  if (!output && !errorText) return null;
  return (
    <div {...rest} className={cx("vdc-tool-section", className)}>
      <h4 className="vdc-tool-section-title">{errorText ? "Error" : "Result"}</h4>
      <div className="vdc-tool-output vdc-sunken" data-error={errorText ? "" : undefined}>
        {errorText ? <div>{errorText}</div> : null}
        {typeof output === "string" || typeof output === "number" ? (
          <pre className="vdc-tool-code-plain">{output}</pre>
        ) : (
          output
        )}
      </div>
    </div>
  );
}
