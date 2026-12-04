import {
  Children,
  createContext,
  memo,
  useContext,
  useEffect,
  isValidElement,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Streamdown } from "streamdown";
import { ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { cx } from "../../cx";
import { Button, IconButton } from "../Button";
import type { IconButtonProps } from "../Button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";
import type { ChatRole, FilePart } from "./types";

export type MessageProps = ComponentProps<"div"> & {
  /** The sender. `user` messages sit at the end of the row in a raised bubble. */
  from: ChatRole;
};

export function Message({ from, className, ...rest }: MessageProps) {
  return <div {...rest} data-from={from} className={cx("vdc-message", className)} />;
}

export type MessageContentProps = ComponentProps<"div">;

export function MessageContent({ className, ...rest }: MessageContentProps) {
  return <div {...rest} className={cx("vdc-message-content", className)} />;
}

export type MessageResponseProps = ComponentProps<typeof Streamdown>;

/** Markdown from the model. It repairs half-written syntax, so it is safe to render mid-stream. */
export const MessageResponse = memo(
  function MessageResponse({ className, controls = false, ...rest }: MessageResponseProps) {
    return (
      <Streamdown {...rest} controls={controls} className={cx("vdc-message-response", className)} />
    );
  },
  (prev, next) => prev.children === next.children && prev.className === next.className,
);

export type MessageActionsProps = ComponentProps<"div">;

export function MessageActions({ className, ...rest }: MessageActionsProps) {
  return <div {...rest} className={cx("vdc-message-actions", className)} />;
}

export type MessageActionProps = Omit<IconButtonProps, "label" | "children"> & {
  /** Shown in a tooltip on hover and focus. */
  tooltip?: string;
  /** Read by screen readers. Falls back to `tooltip`. */
  label?: string;
  children?: ReactNode;
};

export function MessageAction({
  tooltip,
  label,
  variant = "ghost",
  size = "sm",
  children,
  ...rest
}: MessageActionProps) {
  const name = label ?? tooltip ?? "";
  const button = (
    <IconButton {...rest} variant={variant} size={size} label={name} title={tooltip ? "" : name}>
      {children}
    </IconButton>
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

/* ── Branches: several versions of one reply ───────────────────────────── */

type BranchContextValue = {
  current: number;
  total: number;
  setTotal: (total: number) => void;
  goPrevious: () => void;
  goNext: () => void;
};

const BranchContext = createContext<BranchContextValue | null>(null);

function useBranch() {
  const context = useContext(BranchContext);
  if (!context) throw new Error("Message branch parts must sit inside MessageBranch");
  return context;
}

export type MessageBranchProps = ComponentProps<"div"> & {
  /** Index of the branch shown first. */
  defaultBranch?: number;
  onBranchChange?: (branchIndex: number) => void;
};

export function MessageBranch({
  defaultBranch = 0,
  onBranchChange,
  className,
  ...rest
}: MessageBranchProps) {
  const [current, setCurrent] = useState(defaultBranch);
  const [total, setTotal] = useState(0);

  const move = (index: number) => {
    setCurrent(index);
    onBranchChange?.(index);
  };

  const value: BranchContextValue = {
    current,
    total,
    setTotal,
    goPrevious: () => move(current > 0 ? current - 1 : total - 1),
    goNext: () => move(current < total - 1 ? current + 1 : 0),
  };

  return (
    <BranchContext.Provider value={value}>
      <div {...rest} className={cx("vdc-message-branch", className)} />
    </BranchContext.Provider>
  );
}

export type MessageBranchContentProps = ComponentProps<"div">;

/** Renders only the active child. Each child is one version of the reply. */
export function MessageBranchContent({ children, className, ...rest }: MessageBranchContentProps) {
  const { current, setTotal } = useBranch();
  const branches = Children.toArray(children);
  const count = branches.length;
  useEffect(() => {
    setTotal(count);
  }, [count, setTotal]);
  return (
    <div {...rest} className={cx("vdc-message-branch-content", className)}>
      {branches.map((branch, index) => (
        <div
          key={isValidElement(branch) ? (branch.key ?? index) : index}
          hidden={index !== current}
        >
          {branch}
        </div>
      ))}
    </div>
  );
}

export type MessageBranchSelectorProps = ComponentProps<"div">;

/** Hidden while there is only one version. */
export function MessageBranchSelector({ className, ...rest }: MessageBranchSelectorProps) {
  const { total } = useBranch();
  if (total <= 1) return null;
  return (
    <div
      role="group"
      aria-label="Reply versions"
      {...rest}
      className={cx("vdc-message-branch-selector", className)}
    />
  );
}

export type MessageBranchButtonProps = Omit<ComponentProps<typeof Button>, "children"> & {
  children?: ReactNode;
};

export function MessageBranchPrevious({ children, ...rest }: MessageBranchButtonProps) {
  const { goPrevious, total } = useBranch();
  return (
    <IconButton
      size="sm"
      {...rest}
      label="Previous version"
      disabled={total <= 1 || rest.disabled}
      onClick={goPrevious}
    >
      {children ?? <ChevronLeft aria-hidden="true" />}
    </IconButton>
  );
}

export function MessageBranchNext({ children, ...rest }: MessageBranchButtonProps) {
  const { goNext, total } = useBranch();
  return (
    <IconButton
      size="sm"
      {...rest}
      label="Next version"
      disabled={total <= 1 || rest.disabled}
      onClick={goNext}
    >
      {children ?? <ChevronRight aria-hidden="true" />}
    </IconButton>
  );
}

export function MessageBranchPage({ className, ...rest }: ComponentProps<"span">) {
  const { current, total } = useBranch();
  return (
    <span {...rest} aria-live="polite" className={cx("vdc-message-branch-page vdc-num", className)}>
      {current + 1} of {total}
    </span>
  );
}

/** A row under a message that holds actions on one side and the branch selector on the other. */
export function MessageToolbar({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-message-toolbar", className)} />;
}

/* ── Attachments inside a message ──────────────────────────────────────── */

export type MessageAttachmentsProps = ComponentProps<"div">;

export function MessageAttachments({ className, ...rest }: MessageAttachmentsProps) {
  return <div {...rest} className={cx("vdc-message-attachments", className)} />;
}

export type MessageAttachmentProps = ComponentProps<"div"> & {
  data: FilePart;
  /** Shows a remove button when set. */
  onRemove?: () => void;
};

/** One file in a message: an image thumbnail, or an icon for any other type. */
export function MessageAttachment({ data, onRemove, className, ...rest }: MessageAttachmentProps) {
  const name = data.filename || "Attachment";
  const isImage = data.mediaType.startsWith("image/") && Boolean(data.url);
  return (
    <div
      {...rest}
      className={cx("vdc-message-attachment", className)}
      data-kind={isImage ? "image" : "file"}
    >
      {isImage ? (
        <img src={data.url} alt={name} />
      ) : (
        <span className="vdc-message-attachment-file" title={name}>
          <FileText aria-hidden="true" />
          <span>{name}</span>
        </span>
      )}
      {onRemove ? (
        <IconButton
          label={`Remove ${name}`}
          size="sm"
          className="vdc-message-attachment-remove"
          onClick={onRemove}
        >
          <X aria-hidden="true" />
        </IconButton>
      ) : null}
    </div>
  );
}
