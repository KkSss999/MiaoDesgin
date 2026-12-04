/** Structural stand-ins for the AI SDK message types, so VDC needs no `ai` dependency. */

export type ChatRole = "user" | "assistant" | "system";

/** Matches the AI SDK `ChatStatus`. */
export type ChatStatus = "submitted" | "streaming" | "ready" | "error";

export type TextPart = { type: "text"; text: string };

export type FilePart = {
  type: "file";
  /** A `data:`, `blob:` or remote URL. */
  url: string;
  mediaType: string;
  filename?: string;
};

export type SourceDocumentPart = {
  type: "source-document";
  sourceId: string;
  mediaType: string;
  title: string;
  filename?: string;
};

/** Parts this library knows; other part types pass through as `{ type: string }`. */
export type UIMessagePart = TextPart | FilePart | SourceDocumentPart | { type: string };

export type UIMessage = {
  id: string;
  role: ChatRole;
  parts: UIMessagePart[];
};

/** A file or source document with an id, as shown by Attachments. */
export type AttachmentData = (FilePart & { id: string }) | (SourceDocumentPart & { id: string });

/** The tool part states used by tool-calling UIs. */
export type ToolPartState =
  | "input-streaming"
  | "input-available"
  | "output-available"
  | "output-error";
