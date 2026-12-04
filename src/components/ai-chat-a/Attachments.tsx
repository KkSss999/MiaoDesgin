import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { BookOpen, FileText, Image as ImageIcon, Music, Paperclip, Video, X } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import type { IconButtonProps } from "../Button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../overlay/HoverCard";
import type { AttachmentData } from "./types";

export type AttachmentVariant = "grid" | "inline" | "list";
export type MediaCategory = "image" | "video" | "audio" | "document" | "source" | "unknown";

export function getMediaCategory(data: AttachmentData): MediaCategory {
  if (data.type === "source-document") return "source";
  const type = data.mediaType;
  if (type.startsWith("image/")) return "image";
  if (type.startsWith("video/")) return "video";
  if (type.startsWith("audio/")) return "audio";
  if (type.startsWith("text/") || type.startsWith("application/")) return "document";
  return "unknown";
}

export function getAttachmentLabel(data: AttachmentData) {
  if (data.type === "source-document") return data.title || data.filename || "Source";
  if (data.filename) return data.filename;
  return getMediaCategory(data) === "image" ? "Image" : "Attachment";
}

const categoryIcon = {
  image: ImageIcon,
  video: Video,
  audio: Music,
  document: FileText,
  source: BookOpen,
  unknown: Paperclip,
} as const;

const VariantContext = createContext<AttachmentVariant>("grid");

type AttachmentContextValue = {
  data: AttachmentData;
  category: MediaCategory;
  label: string;
  onRemove?: () => void;
};

const AttachmentContext = createContext<AttachmentContextValue | null>(null);

function useAttachment() {
  const context = useContext(AttachmentContext);
  if (!context) throw new Error("Attachment parts must sit inside Attachment");
  return context;
}

export type AttachmentsProps = ComponentProps<"div"> & {
  variant?: AttachmentVariant;
};

/** A set of attachments. The variant sets the layout of every attachment inside. */
export function Attachments({ variant = "grid", className, ...rest }: AttachmentsProps) {
  return (
    <VariantContext.Provider value={variant}>
      <div {...rest} data-variant={variant} className={cx("vdc-attachments", className)} />
    </VariantContext.Provider>
  );
}

export type AttachmentProps = ComponentProps<"div"> & {
  data: AttachmentData;
  onRemove?: () => void;
};

export function Attachment({ data, onRemove, className, ...rest }: AttachmentProps) {
  const variant = useContext(VariantContext);
  const value: AttachmentContextValue = {
    data,
    category: getMediaCategory(data),
    label: getAttachmentLabel(data),
    onRemove,
  };
  return (
    <AttachmentContext.Provider value={value}>
      <div {...rest} data-variant={variant} className={cx("vdc-attachment", className)} />
    </AttachmentContext.Provider>
  );
}

export type AttachmentPreviewProps = ComponentProps<"div"> & {
  /** Shown when there is nothing to preview. */
  fallbackIcon?: ReactNode;
};

/** The thumbnail: an image, a muted video frame, or an icon for the media type. */
export function AttachmentPreview({
  fallbackIcon,
  className,
  children,
  ...rest
}: AttachmentPreviewProps) {
  const { data, category, label } = useAttachment();
  const Icon = categoryIcon[category];
  const url = data.type === "file" ? data.url : "";
  let content: ReactNode;
  if (category === "image" && url) {
    content = <img src={url} alt={label} />;
  } else if (category === "video" && url) {
    content = <video src={url} muted preload="metadata" aria-label={label} />;
  } else {
    content = fallbackIcon ?? <Icon aria-hidden="true" />;
  }
  return (
    <div {...rest} data-category={category} className={cx("vdc-attachment-preview", className)}>
      {children ?? content}
    </div>
  );
}

export type AttachmentInfoProps = ComponentProps<"div"> & {
  /** Show the media type under the file name. */
  showMediaType?: boolean;
};

export function AttachmentInfo({ showMediaType = false, className, ...rest }: AttachmentInfoProps) {
  const { data, label } = useAttachment();
  return (
    <div {...rest} className={cx("vdc-attachment-info", className)}>
      <span className="vdc-attachment-name">{label}</span>
      {showMediaType && data.mediaType ? (
        <span className="vdc-attachment-type">{data.mediaType}</span>
      ) : null}
    </div>
  );
}

export type AttachmentRemoveProps = Omit<IconButtonProps, "label" | "children"> & {
  /** Screen reader name. The file name is appended. */
  label?: string;
  children?: ReactNode;
};

export function AttachmentRemove({
  label = "Remove",
  size = "sm",
  className,
  children,
  onClick,
  ...rest
}: AttachmentRemoveProps) {
  const { onRemove, label: name } = useAttachment();
  if (!onRemove) return null;
  return (
    <IconButton
      {...rest}
      size={size}
      label={`${label} ${name}`}
      className={cx("vdc-attachment-remove", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onRemove();
      }}
    >
      {children ?? <X aria-hidden="true" />}
    </IconButton>
  );
}

export type AttachmentHoverCardProps = ComponentProps<typeof HoverCard>;

export function AttachmentHoverCard({
  openDelay = 0,
  closeDelay = 0,
  ...rest
}: AttachmentHoverCardProps) {
  return <HoverCard openDelay={openDelay} closeDelay={closeDelay} {...rest} />;
}

export const AttachmentHoverCardTrigger = HoverCardTrigger;

export function AttachmentHoverCardContent({
  align = "start",
  className,
  ...rest
}: ComponentProps<typeof HoverCardContent>) {
  return (
    <HoverCardContent
      {...rest}
      align={align}
      className={cx("vdc-attachment-hover-card", className)}
    />
  );
}

export function AttachmentEmpty({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div {...rest} className={cx("vdc-attachment-empty", className)}>
      {children ?? "No attachments"}
    </div>
  );
}
