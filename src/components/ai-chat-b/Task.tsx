import type { ComponentProps, ReactNode } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cx } from "../../cx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

export function Task({
  defaultOpen = true,
  className,
  ...rest
}: ComponentProps<typeof Collapsible>) {
  return <Collapsible defaultOpen={defaultOpen} {...rest} className={cx("vdc-task", className)} />;
}

export type TaskTriggerProps = Omit<ComponentProps<typeof CollapsibleTrigger>, "title"> & {
  title: ReactNode;
};

export function TaskTrigger({ title, className, children, ...rest }: TaskTriggerProps) {
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-task-trigger", className)}>
      {children ?? (
        <>
          <Search aria-hidden="true" />
          <span className="vdc-task-title">{title}</span>
          <ChevronDown className="vdc-ai-chevron" aria-hidden="true" />
        </>
      )}
    </CollapsibleTrigger>
  );
}

export function TaskContent({
  className,
  children,
  ...rest
}: ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent {...rest} className={cx("vdc-task-content", className)}>
      <div className="vdc-task-items">{children}</div>
    </CollapsibleContent>
  );
}

export function TaskItem({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-task-item", className)} />;
}

/** An inline chip for a file name inside a task item. */
export function TaskItemFile({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-task-item-file", className)} />;
}
