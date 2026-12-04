import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";
import { ScrollArea } from "../nav/ScrollArea";

export type QueueMessagePart = {
  type: string;
  text?: string;
  url?: string;
  filename?: string;
  mediaType?: string;
};

export type QueueMessage = {
  id: string;
  parts: QueueMessagePart[];
};

export type QueueTodo = {
  id: string;
  title: string;
  description?: string;
  status?: "pending" | "completed";
};

export function Queue({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-queue vdc-solid-2", className)} />;
}

export function QueueSection({
  defaultOpen = true,
  className,
  ...rest
}: ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      {...rest}
      className={cx("vdc-queue-section", className)}
    />
  );
}

export function QueueSectionTrigger({
  className,
  children,
  ...rest
}: ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-queue-section-trigger", className)}>
      {children}
      <ChevronDown className="vdc-ai-chevron" aria-hidden="true" />
    </CollapsibleTrigger>
  );
}

export type QueueSectionLabelProps = ComponentProps<"span"> & {
  label: string;
  count?: number;
  icon?: ReactNode;
};

export function QueueSectionLabel({
  label,
  count,
  icon,
  className,
  ...rest
}: QueueSectionLabelProps) {
  return (
    <span {...rest} className={cx("vdc-queue-section-label", className)}>
      {icon}
      <span>
        {count !== undefined ? `${count} ` : null}
        {label}
      </span>
    </span>
  );
}

export function QueueSectionContent({
  className,
  ...rest
}: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-queue-section-content", className)} />;
}

export function QueueList({ className, children, ...rest }: ComponentProps<typeof ScrollArea>) {
  return (
    <ScrollArea {...rest} className={cx("vdc-queue-list", className)}>
      <ul className="vdc-queue-items">{children}</ul>
    </ScrollArea>
  );
}

export function QueueItem({ className, ...rest }: ComponentProps<"li">) {
  return <li {...rest} className={cx("vdc-queue-item", className)} />;
}

type CompletedProps = { completed?: boolean };

export function QueueItemIndicator({
  completed = false,
  className,
  ...rest
}: ComponentProps<"span"> & CompletedProps) {
  return (
    <span
      {...rest}
      data-completed={completed || undefined}
      className={cx("vdc-queue-item-indicator", className)}
    />
  );
}

export function QueueItemContent({
  completed = false,
  className,
  ...rest
}: ComponentProps<"span"> & CompletedProps) {
  return (
    <span
      {...rest}
      data-completed={completed || undefined}
      className={cx("vdc-queue-item-content", className)}
    />
  );
}

export function QueueItemDescription({
  completed = false,
  className,
  ...rest
}: ComponentProps<"div"> & CompletedProps) {
  return (
    <div
      {...rest}
      data-completed={completed || undefined}
      className={cx("vdc-queue-item-description", className)}
    />
  );
}

export function QueueItemActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-queue-item-actions", className)} />;
}

export function QueueItemAction({
  className,
  children,
  ...rest
}: Partial<ComponentProps<typeof IconButton>>) {
  return (
    <IconButton
      label="Item action"
      size="sm"
      {...rest}
      className={cx("vdc-queue-item-action", className)}
    >
      {children}
    </IconButton>
  );
}

export function QueueItemAttachment({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-queue-item-attachment", className)} />;
}

export function QueueItemImage({ className, alt = "", ...rest }: ComponentProps<"img">) {
  return <img alt={alt} {...rest} className={cx("vdc-queue-item-image", className)} />;
}

export function QueueItemFile({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-queue-item-file", className)} />;
}
