/** Where a tool call is in its life. Same strings as the AI SDK tool part states. */
export type ToolState =
  | "input-streaming"
  | "input-available"
  | "approval-requested"
  | "approval-responded"
  | "output-available"
  | "output-error"
  | "output-denied";

export type ToolApproval = {
  id: string;
  /** Unset until the person answers. */
  approved?: boolean;
  reason?: string;
};

/** The structural part of a tool call that Tool and Confirmation read. */
export type ToolPart = {
  /** `tool-<name>` for a typed tool, `dynamic-tool` when the name arrives in `toolName`. */
  type: `tool-${string}` | "dynamic-tool";
  state: ToolState;
  toolName?: string;
  input?: unknown;
  output?: unknown;
  errorText?: string;
  approval?: ToolApproval;
};

/** A message shaped like the AI SDK `UIMessage`, with only what these components read. */
export type UIMessageLike = {
  id: string;
  role: "system" | "user" | "assistant";
  parts: ({ type: string } & Record<string, unknown>)[];
};
