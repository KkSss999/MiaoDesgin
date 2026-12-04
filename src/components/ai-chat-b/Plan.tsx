import { createContext, use, type ComponentProps } from "react";
import { ChevronsUpDown } from "lucide-react";
import { cx } from "../../cx";
import { Card } from "../Card";
import { IconButton } from "../Button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

const PlanContext = createContext<{ isStreaming: boolean } | null>(null);

function usePlan() {
  const value = use(PlanContext);
  if (!value) throw new Error("Plan parts must be used inside <Plan>.");
  return value;
}

export type PlanProps = ComponentProps<typeof Collapsible> & {
  /** Shows the title and description in the shimmer tint while the plan is being written. */
  isStreaming?: boolean;
};

export function Plan({ isStreaming = false, className, children, ...rest }: PlanProps) {
  return (
    <PlanContext value={{ isStreaming }}>
      <Collapsible {...rest} asChild>
        <Card
          level={2}
          data-streaming={isStreaming || undefined}
          className={cx("vdc-plan", className)}
        >
          {children}
        </Card>
      </Collapsible>
    </PlanContext>
  );
}

export function PlanHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-plan-header", className)} />;
}

export function PlanTitle({ className, children, ...rest }: ComponentProps<"div">) {
  const { isStreaming } = usePlan();
  return (
    <div
      {...rest}
      data-shimmer={isStreaming || undefined}
      className={cx("vdc-plan-title", isStreaming && "vdc-shimmer", className)}
    >
      {children}
    </div>
  );
}

export function PlanDescription({ className, children, ...rest }: ComponentProps<"p">) {
  const { isStreaming } = usePlan();
  return (
    <p {...rest} className={cx("vdc-plan-description", isStreaming && "vdc-shimmer", className)}>
      {children}
    </p>
  );
}

export function PlanAction({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-plan-action", className)} />;
}

export function PlanTrigger({ className, ...rest }: Partial<ComponentProps<typeof IconButton>>) {
  return (
    <CollapsibleTrigger asChild>
      <IconButton label="Toggle plan" size="sm" {...rest} className={className}>
        <ChevronsUpDown aria-hidden="true" />
      </IconButton>
    </CollapsibleTrigger>
  );
}

export function PlanContent({ className, ...rest }: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-plan-content", className)} />;
}

export function PlanFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-plan-footer", className)} />;
}
