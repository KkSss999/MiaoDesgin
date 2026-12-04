import { createContext, useContext, type ComponentProps } from "react";
import { Check, ChevronDown, Copy, FileText } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Avatar, AvatarFallback } from "../feedback/Avatar";
import { Collapsible, CollapsibleContent } from "../nav/Collapsible";
import { useControllable, useCopy } from "./hooks";

export type CommitFileStatusKind = "added" | "modified" | "deleted" | "renamed";

const statusLabel: Record<CommitFileStatusKind, string> = {
  added: "A",
  modified: "M",
  deleted: "D",
  renamed: "R",
};

const CommitContext = createContext({ open: false, toggle: () => {} });

export type CommitProps = ComponentProps<typeof Collapsible>;

export function Commit({
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: CommitProps) {
  const [current, setOpen] = useControllable({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  return (
    <CommitContext.Provider value={{ open: current, toggle: () => setOpen(!current) }}>
      <Collapsible
        {...rest}
        open={current}
        onOpenChange={setOpen}
        className={cx("vdc-commit vdc-solid-2", className)}
      >
        {children}
      </Collapsible>
    </CommitContext.Provider>
  );
}

/**
 * The summary row. Clicking it with a pointer toggles the files; the chevron button is the
 * keyboard path, so buttons inside `CommitActions` stay separate controls.
 */
export function CommitHeader({ className, children, onClick, ...rest }: ComponentProps<"div">) {
  const { open, toggle } = useContext(CommitContext);
  return (
    <div
      {...rest}
      className={cx("vdc-commit-header", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !(event.target as HTMLElement).closest("button, a, input")) {
          toggle();
        }
      }}
    >
      {children}
      <button
        type="button"
        className="vdc-commit-toggle"
        aria-expanded={open}
        aria-label={open ? "Hide changed files" : "Show changed files"}
        onClick={toggle}
      >
        <ChevronDown aria-hidden="true" />
      </button>
    </div>
  );
}

export function CommitAuthor({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-author", className)} />;
}

export function CommitAuthorAvatar({
  initials,
  ...rest
}: ComponentProps<typeof Avatar> & { initials: string }) {
  return (
    <Avatar size="sm" {...rest}>
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

export function CommitInfo({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-info", className)} />;
}

export function CommitMessage({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-commit-message", className)} />;
}

export function CommitMetadata({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-metadata", className)} />;
}

export function CommitHash({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-commit-hash vdc-num", className)} />;
}

export function CommitSeparator({ className, children, ...rest }: ComponentProps<"span">) {
  return (
    <span {...rest} aria-hidden="true" className={cx("vdc-commit-separator", className)}>
      {children ?? "•"}
    </span>
  );
}

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function formatRelative(date: Date) {
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of steps) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit);
  }
  return relative.format(seconds, "second");
}

export function CommitTimestamp({
  date,
  children,
  ...rest
}: ComponentProps<"time"> & { date: Date }) {
  return (
    <time {...rest} dateTime={date.toISOString()}>
      {children ?? formatRelative(date)}
    </time>
  );
}

export function CommitActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-actions", className)} />;
}

export type CommitCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  hash: string;
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export function CommitCopyButton({
  hash,
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: CommitCopyButtonProps) {
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : "Copy commit hash"}
      onClick={() => void copy(hash)}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}

export function CommitContent({ className, ...rest }: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-commit-content", className)} />;
}

export function CommitFiles({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-files", className)} />;
}

export function CommitFile({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-file", className)} />;
}

export function CommitFileInfo({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-file-info", className)} />;
}

export type CommitFileStatusProps = ComponentProps<"span"> & { status: CommitFileStatusKind };

export function CommitFileStatus({ status, className, children, ...rest }: CommitFileStatusProps) {
  return (
    <span
      title={status}
      {...rest}
      data-status={status}
      className={cx("vdc-commit-file-status", className)}
    >
      {children ?? statusLabel[status]}
    </span>
  );
}

export function CommitFileIcon({ className, ...rest }: ComponentProps<typeof FileText>) {
  return (
    <FileText aria-hidden="true" {...rest} className={cx("vdc-commit-file-icon", className)} />
  );
}

export function CommitFilePath({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-commit-file-path", className)} />;
}

export function CommitFileChanges({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-commit-file-changes vdc-num", className)} />;
}

export function CommitFileAdditions({
  count,
  className,
  children,
  ...rest
}: ComponentProps<"span"> & { count: number }) {
  if (count <= 0) return null;
  return (
    <span {...rest} data-kind="add" className={cx("vdc-commit-file-delta", className)}>
      {children ?? `+${count}`}
    </span>
  );
}

export function CommitFileDeletions({
  count,
  className,
  children,
  ...rest
}: ComponentProps<"span"> & { count: number }) {
  if (count <= 0) return null;
  return (
    <span {...rest} data-kind="del" className={cx("vdc-commit-file-delta", className)}>
      {children ?? `−${count}`}
    </span>
  );
}
