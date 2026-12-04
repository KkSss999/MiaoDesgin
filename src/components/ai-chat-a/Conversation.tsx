import type { ComponentProps, ReactNode } from "react";
import { StickToBottom, useStickToBottomContext } from "use-stick-to-bottom";
import { ArrowDown, Download } from "lucide-react";
import { cx } from "../../cx";
import { IconButton, Button } from "../Button";
import type { ButtonProps, IconButtonProps } from "../Button";
import type { UIMessage } from "./types";

export type ConversationProps = ComponentProps<typeof StickToBottom>;

/** A scroll area that keeps the newest message in view until the reader scrolls away. */
export function Conversation({
  className,
  initial = "instant",
  resize = "instant",
  ...rest
}: ConversationProps) {
  return (
    <StickToBottom
      role="log"
      initial={initial}
      resize={resize}
      {...rest}
      className={cx("vdc-conversation", className)}
    />
  );
}

export type ConversationContentProps = ComponentProps<typeof StickToBottom.Content>;

export function ConversationContent({ className, ...rest }: ConversationContentProps) {
  return <StickToBottom.Content {...rest} className={cx("vdc-conversation-content", className)} />;
}

export type ConversationEmptyStateProps = Omit<ComponentProps<"div">, "title"> & {
  title?: string;
  description?: string;
  /** Shown above the text. */
  icon?: ReactNode;
};

export function ConversationEmptyState({
  title = "No messages yet",
  description = "Start a conversation to see messages here",
  icon,
  className,
  children,
  ...rest
}: ConversationEmptyStateProps) {
  return (
    <div {...rest} className={cx("vdc-conversation-empty", className)}>
      {children ?? (
        <>
          {icon ? <div className="vdc-conversation-empty-icon">{icon}</div> : null}
          <div className="vdc-conversation-empty-text">
            <h3>{title}</h3>
            {description ? <p>{description}</p> : null}
          </div>
        </>
      )}
    </div>
  );
}

export type ConversationScrollButtonProps = Partial<IconButtonProps>;

/** Appears when the reader has scrolled up; jumps to the newest message. */
export function ConversationScrollButton({
  className,
  label = "Scroll to latest",
  children,
  ...rest
}: ConversationScrollButtonProps) {
  const { isAtBottom, scrollToBottom } = useStickToBottomContext();
  if (isAtBottom) return null;
  return (
    <IconButton
      variant="secondary"
      size="sm"
      onClick={() => void scrollToBottom()}
      {...rest}
      label={label}
      className={cx("vdc-conversation-scroll", className)}
    >
      {children ?? <ArrowDown aria-hidden="true" />}
    </IconButton>
  );
}

function messageText(message: UIMessage) {
  return message.parts
    .map((part) => ("text" in part && typeof part.text === "string" ? part.text : ""))
    .filter(Boolean)
    .join("");
}

const roleLabel = { user: "User", assistant: "Assistant", system: "System" } as const;

/** Turns messages into Markdown, one `**Role:** text` block per message. */
export function messagesToMarkdown(
  messages: UIMessage[],
  formatMessage: (message: UIMessage, index: number) => string = (message) =>
    `**${roleLabel[message.role]}:** ${messageText(message)}`,
) {
  return messages.map((message, index) => formatMessage(message, index)).join("\n\n");
}

export type ConversationDownloadProps = Omit<ButtonProps, "onClick"> & {
  messages: UIMessage[];
  /** Defaults to `conversation.md`. */
  filename?: string;
  formatMessage?: (message: UIMessage, index: number) => string;
};

/** Downloads the conversation as a Markdown file. */
export function ConversationDownload({
  messages,
  filename = "conversation.md",
  formatMessage,
  className,
  children,
  ...rest
}: ConversationDownloadProps) {
  const download = () => {
    const blob = new Blob([messagesToMarkdown(messages, formatMessage)], {
      type: "text/markdown",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <Button
      variant="secondary"
      size="sm"
      {...rest}
      onClick={download}
      className={cx("vdc-conversation-download", className)}
      icon={<Download aria-hidden="true" />}
    >
      {children ?? "Download"}
    </Button>
  );
}
