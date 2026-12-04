import { useMemo, useRef, useState, type ReactNode } from "react";
import { Copy, Globe, MessageSquare, RefreshCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  Attachment,
  AttachmentHoverCard,
  AttachmentHoverCardContent,
  AttachmentHoverCardTrigger,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
  Button,
  Conversation,
  ConversationContent,
  ConversationDownload,
  ConversationEmptyState,
  ConversationScrollButton,
  Image,
  Message,
  MessageAction,
  MessageActions,
  MessageAttachment,
  MessageAttachments,
  MessageBranch,
  MessageBranchContent,
  MessageBranchNext,
  MessageBranchPage,
  MessageBranchPrevious,
  MessageBranchSelector,
  MessageContent,
  MessageResponse,
  MessageToolbar,
  ModelSelector,
  ModelSelectorContent,
  ModelSelectorEmpty,
  ModelSelectorGroup,
  ModelSelectorInput,
  ModelSelectorItem,
  ModelSelectorList,
  ModelSelectorLogo,
  ModelSelectorLogoGroup,
  ModelSelectorName,
  ModelSelectorTrigger,
  OpenIn,
  OpenInChatGPT,
  OpenInClaude,
  OpenInContent,
  OpenInCursor,
  OpenInLabel,
  OpenInScira,
  OpenInSeparator,
  OpenInT3,
  OpenInTrigger,
  OpenInv0,
  PromptInput,
  PromptInputActionAddAttachments,
  PromptInputActionAddScreenshot,
  PromptInputActionMenu,
  PromptInputActionMenuContent,
  PromptInputActionMenuTrigger,
  PromptInputAttachments,
  PromptInputBody,
  PromptInputButton,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputProvider,
  PromptInputSelect,
  PromptInputSelectContent,
  PromptInputSelectItem,
  PromptInputSelectTrigger,
  PromptInputSelectValue,
  PromptInputSpeechButton,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
  Question,
  QuestionActions,
  QuestionDescription,
  QuestionInput,
  QuestionOption,
  QuestionOptions,
  QuestionPrompt,
  QuestionSubmit,
  Shimmer,
  Suggestion,
  Suggestions,
  usePromptInputController,
} from "@vendlinc/vdc";
import type {
  AttachmentData,
  ChatStatus,
  PromptInputMessage,
  QuestionResponse,
  UIMessage,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const GROUP = "AI Elements: Chat";

/* ── Sample data ───────────────────────────────────────────────────────── */

/** A small picture painted from the active theme's tokens, as a PNG data URL. */
function swatch(seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 240;
  canvas.height = 240;
  const context = canvas.getContext("2d");
  if (!context) return "";
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim() || "gray";
  context.fillStyle = token("--bg-4");
  context.fillRect(0, 0, 240, 240);
  context.fillStyle = token("--bg-3");
  context.fillRect(0, 150 + (seed % 3) * 10, 240, 100);
  context.fillStyle = token("--bg-5");
  context.beginPath();
  context.arc(70 + seed * 40, 80, 34, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = token("--ink-1");
  context.fillRect(150, 100 + seed * 8, 12, 80);
  return canvas.toDataURL("image/png");
}

function useSwatches(count = 3) {
  return useMemo(() => Array.from({ length: count }, (_, index) => swatch(index)), [count]);
}

const textMessage = (id: string, role: UIMessage["role"], text: string): UIMessage => ({
  id,
  role,
  parts: [{ type: "text", text }],
});

const seedMessages: UIMessage[] = [
  textMessage("m1", "user", "How do I keep a chat scrolled to the newest message?"),
  textMessage(
    "m2",
    "assistant",
    "Wrap the messages in a `Conversation`. It sticks to the bottom while new text arrives, and it lets go as soon as the reader scrolls up.\n\n- Content that grows keeps the view pinned.\n- A scroll button appears when the reader is away from the end.\n\n```ts\nconst { scrollToBottom, isAtBottom } = useStickToBottomContext();\n```",
  ),
  textMessage("m3", "user", "Can I download the thread?"),
  textMessage(
    "m4",
    "assistant",
    "Yes. Add `ConversationDownload` next to the scroll button. It writes the messages as Markdown.",
  ),
];

const longMessages: UIMessage[] = Array.from({ length: 12 }, (_, index) =>
  textMessage(
    `long-${index}`,
    index % 2 === 0 ? "user" : "assistant",
    index % 2 === 0
      ? `Question ${index / 2 + 1}: what changes when the list gets long?`
      : "The newest message stays in view until you scroll up. Then a button brings you back.",
  ),
);

function textOf(message: UIMessage) {
  return message.parts.map((part) => ("text" in part ? String(part.text) : "")).join("");
}

function Stage({ children, height = "26rem" }: { children: ReactNode; height?: string }) {
  return (
    <div className="flex w-full max-w-[40rem] flex-col" style={{ height }}>
      {children}
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-[40rem]">{children}</div>;
}

function renderMessage(message: UIMessage) {
  return (
    <Message from={message.role} key={message.id}>
      <MessageContent>
        <MessageResponse>{textOf(message)}</MessageResponse>
      </MessageContent>
    </Message>
  );
}

/* ── Conversation ──────────────────────────────────────────────────────── */

function ConversationDemo() {
  return (
    <Stage>
      <Conversation className="vdc-sunken rounded-[var(--radius-3)]">
        <ConversationContent>{longMessages.map(renderMessage)}</ConversationContent>
        <ConversationDownload messages={longMessages} />
        <ConversationScrollButton />
      </Conversation>
    </Stage>
  );
}

function ConversationEmptyDemo() {
  return (
    <Stage height="14rem">
      <Conversation className="vdc-sunken rounded-[var(--radius-3)]">
        <ConversationContent>
          <ConversationEmptyState
            icon={<MessageSquare aria-hidden="true" />}
            title="Start a conversation"
            description="Type a message below to begin chatting"
          />
        </ConversationContent>
      </Conversation>
    </Stage>
  );
}

/* ── Message ───────────────────────────────────────────────────────────── */

function MessageDemo() {
  const [liked, setLiked] = useState<"up" | "down" | null>(null);
  return (
    <Frame>
      <div className="flex flex-col gap-5">
        {seedMessages.slice(0, 2).map(renderMessage)}
        <MessageActions>
          <MessageAction tooltip="Retry" label="Retry">
            <RefreshCcw aria-hidden="true" />
          </MessageAction>
          <MessageAction
            tooltip="Good response"
            label="Good response"
            aria-pressed={liked === "up"}
            onClick={() => setLiked("up")}
          >
            <ThumbsUp aria-hidden="true" />
          </MessageAction>
          <MessageAction
            tooltip="Bad response"
            label="Bad response"
            aria-pressed={liked === "down"}
            onClick={() => setLiked("down")}
          >
            <ThumbsDown aria-hidden="true" />
          </MessageAction>
          <MessageAction
            tooltip="Copy"
            label="Copy"
            onClick={() => void navigator.clipboard.writeText(textOf(seedMessages[1]!))}
          >
            <Copy aria-hidden="true" />
          </MessageAction>
        </MessageActions>
      </div>
    </Frame>
  );
}

const branchReplies = [
  "A `Conversation` pins the view to the newest message and releases it when you scroll up.",
  "Wrap your messages in `Conversation`. It follows new text until you scroll away, then shows a button to jump back.",
  "Use `Conversation` and `ConversationScrollButton`. Together they keep the latest reply in view.",
];

function BranchDemo() {
  return (
    <Frame>
      <MessageBranch>
        <MessageBranchContent>
          {branchReplies.map((reply) => (
            <Message from="assistant" key={reply}>
              <MessageContent>
                <MessageResponse>{reply}</MessageResponse>
              </MessageContent>
            </Message>
          ))}
        </MessageBranchContent>
        <MessageToolbar>
          <MessageActions>
            <MessageAction tooltip="Copy" label="Copy">
              <Copy aria-hidden="true" />
            </MessageAction>
          </MessageActions>
          <MessageBranchSelector>
            <MessageBranchPrevious />
            <MessageBranchPage />
            <MessageBranchNext />
          </MessageBranchSelector>
        </MessageToolbar>
      </MessageBranch>
    </Frame>
  );
}

function MessageAttachmentDemo() {
  const [one, two] = useSwatches(2);
  return (
    <Frame>
      <Message from="user">
        <MessageAttachments>
          <MessageAttachment
            data={{ type: "file", url: one ?? "", mediaType: "image/png", filename: "sketch.png" }}
          />
          <MessageAttachment
            data={{ type: "file", url: two ?? "", mediaType: "image/png", filename: "mock.png" }}
          />
          <MessageAttachment
            data={{ type: "file", url: "", mediaType: "application/pdf", filename: "brief.pdf" }}
          />
        </MessageAttachments>
        <MessageContent>
          <MessageResponse>Which of these layouts reads best?</MessageResponse>
        </MessageContent>
      </Message>
    </Frame>
  );
}

/* ── Attachments ───────────────────────────────────────────────────────── */

function useSampleAttachments(): AttachmentData[] {
  const [one, two] = useSwatches(2);
  return [
    { id: "a1", type: "file", url: one ?? "", mediaType: "image/png", filename: "sketch.png" },
    { id: "a2", type: "file", url: two ?? "", mediaType: "image/png", filename: "mock.png" },
    { id: "a3", type: "file", url: "", mediaType: "application/pdf", filename: "brief.pdf" },
    { id: "a4", type: "file", url: "", mediaType: "audio/mpeg", filename: "voice-note.mp3" },
    { id: "a5", type: "file", url: "", mediaType: "video/mp4", filename: "walkthrough.mp4" },
    {
      id: "a6",
      type: "source-document",
      sourceId: "s1",
      mediaType: "text/html",
      title: "Design tokens",
    },
  ];
}

function AttachmentsDemo({ variant }: { variant: "grid" | "inline" | "list" }) {
  const initial = useSampleAttachments();
  const [items, setItems] = useState(initial);
  return (
    <Frame>
      <Attachments variant={variant}>
        {items.map((item) => (
          <Attachment
            key={item.id}
            data={item}
            onRemove={() => setItems((all) => all.filter((entry) => entry.id !== item.id))}
          >
            <AttachmentPreview />
            {variant !== "grid" ? <AttachmentInfo showMediaType={variant === "list"} /> : null}
            <AttachmentRemove />
          </Attachment>
        ))}
      </Attachments>
    </Frame>
  );
}

function AttachmentHoverDemo() {
  const [one] = useSwatches(1);
  const data: AttachmentData = {
    id: "h1",
    type: "file",
    url: one ?? "",
    mediaType: "image/png",
    filename: "sketch.png",
  };
  return (
    <Attachments variant="inline">
      <AttachmentHoverCard>
        <AttachmentHoverCardTrigger asChild>
          <Attachment data={data}>
            <AttachmentPreview />
            <AttachmentInfo />
          </Attachment>
        </AttachmentHoverCardTrigger>
        <AttachmentHoverCardContent>
          <img src={one} alt="sketch.png" />
        </AttachmentHoverCardContent>
      </AttachmentHoverCard>
    </Attachments>
  );
}

/* ── Prompt Input ──────────────────────────────────────────────────────── */

const models = [
  { id: "orbit-large", name: "Orbit Large" },
  { id: "orbit-fast", name: "Orbit Fast" },
];

function PromptInputDemo() {
  const [text, setText] = useState("");
  const [model, setModel] = useState(models[0]!.id);
  const [search, setSearch] = useState(false);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [sent, setSent] = useState<PromptInputMessage | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = (message: PromptInputMessage) => {
    if (status === "streaming") {
      setStatus("ready");
      return;
    }
    if (!message.text && message.files.length === 0) return;
    setSent(message);
    setText("");
  };

  return (
    <Frame>
      <div className="flex flex-col gap-3">
        <PromptInput onSubmit={submit} multiple globalDrop>
          <PromptInputHeader>
            <PromptInputAttachments />
          </PromptInputHeader>
          <PromptInputBody>
            <PromptInputTextarea
              ref={textareaRef}
              value={text}
              onChange={(event) => setText(event.currentTarget.value)}
            />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools>
              <PromptInputActionMenu>
                <PromptInputActionMenuTrigger />
                <PromptInputActionMenuContent>
                  <PromptInputActionAddAttachments />
                  <PromptInputActionAddScreenshot />
                </PromptInputActionMenuContent>
              </PromptInputActionMenu>
              <PromptInputSpeechButton textareaRef={textareaRef} onTranscriptionChange={setText} />
              <PromptInputButton
                tooltip={{ content: "Search the web", shortcut: "⌘K" }}
                variant={search ? "secondary" : "ghost"}
                aria-pressed={search}
                onClick={() => setSearch(!search)}
              >
                <Globe aria-hidden="true" />
                <span>Search</span>
              </PromptInputButton>
              <PromptInputSelect value={model} onValueChange={setModel}>
                <PromptInputSelectTrigger aria-label="Model">
                  <PromptInputSelectValue />
                </PromptInputSelectTrigger>
                <PromptInputSelectContent>
                  {models.map((entry) => (
                    <PromptInputSelectItem key={entry.id} value={entry.id}>
                      {entry.name}
                    </PromptInputSelectItem>
                  ))}
                </PromptInputSelectContent>
              </PromptInputSelect>
            </PromptInputTools>
            <PromptInputSubmit status={status} disabled={!text.trim() && status === "ready"} />
          </PromptInputFooter>
        </PromptInput>
        <div className="flex flex-wrap items-center gap-2">
          <span className="vdc-label">Status</span>
          {(["ready", "submitted", "streaming", "error"] as const).map((value) => (
            <Button
              key={value}
              size="sm"
              variant={status === value ? "primary" : "secondary"}
              onClick={() => setStatus(value)}
            >
              {value}
            </Button>
          ))}
        </div>
        {sent ? (
          <p className="m-0 text-[length:var(--text-sm)] text-ink-2">
            Submitted: “{sent.text || "(no text)"}” with {sent.files.length} file(s)
          </p>
        ) : null}
      </div>
    </Frame>
  );
}

function ProviderControls() {
  const controller = usePromptInputController();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" onClick={() => controller.textInput.setInput("Summarize this thread")}>
        Fill text
      </Button>
      <Button size="sm" onClick={() => controller.textInput.clear()}>
        Clear
      </Button>
      <span className="vdc-num text-[length:var(--text-sm)] text-ink-2">
        {controller.textInput.value.length} chars, {controller.attachments.files.length} files
      </span>
    </div>
  );
}

function PromptInputProviderDemo() {
  return (
    <Frame>
      <PromptInputProvider initialInput="Draft kept outside the form">
        <div className="flex flex-col gap-3">
          <ProviderControls />
          <PromptInput onSubmit={() => undefined}>
            <PromptInputBody>
              <PromptInputTextarea />
            </PromptInputBody>
            <PromptInputFooter>
              <PromptInputTools />
              <PromptInputSubmit />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </PromptInputProvider>
    </Frame>
  );
}

function PromptInputLimitsDemo() {
  const [error, setError] = useState("");
  return (
    <Frame>
      <div className="flex flex-col gap-3">
        <PromptInput
          onSubmit={() => undefined}
          accept="image/*"
          multiple
          maxFiles={2}
          maxFileSize={1_000_000}
          onError={(failure) => setError(`${failure.code}: ${failure.message}`)}
        >
          <PromptInputHeader>
            <PromptInputAttachments />
          </PromptInputHeader>
          <PromptInputBody>
            <PromptInputTextarea placeholder="Drop up to two images under 1 MB…" />
          </PromptInputBody>
          <PromptInputFooter>
            <PromptInputTools>
              <PromptInputActionMenu>
                <PromptInputActionMenuTrigger />
                <PromptInputActionMenuContent>
                  <PromptInputActionAddAttachments label="Add images" />
                </PromptInputActionMenuContent>
              </PromptInputActionMenu>
            </PromptInputTools>
            <PromptInputSubmit />
          </PromptInputFooter>
        </PromptInput>
        <p className="m-0 min-h-[1.4em] text-[length:var(--text-sm)] text-ink-2">{error}</p>
      </div>
    </Frame>
  );
}

/* ── Suggestion ────────────────────────────────────────────────────────── */

const suggestionList = [
  "What are the latest trends in AI?",
  "How does machine learning work?",
  "Explain quantum computing",
  "Best practices for React development",
  "Tell me about TypeScript benefits",
  "How to optimize database queries?",
];

function SuggestionDemo() {
  const [picked, setPicked] = useState("");
  return (
    <Frame>
      <div className="flex flex-col gap-3">
        <Suggestions>
          {suggestionList.map((entry) => (
            <Suggestion key={entry} suggestion={entry} onClick={setPicked} />
          ))}
        </Suggestions>
        <p className="m-0 text-[length:var(--text-sm)] text-ink-2">
          {picked ? `Picked: ${picked}` : "Pick a suggestion."}
        </p>
      </div>
    </Frame>
  );
}

/* ── Model Selector ────────────────────────────────────────────────────── */

const modelGroups = [
  {
    provider: "anthropic",
    label: "Anthropic",
    models: ["Claude Haiku", "Claude Sonnet", "Claude Opus"],
  },
  { provider: "openai", label: "OpenAI", models: ["GPT Mini", "GPT Large"] },
  { provider: "google", label: "Google", models: ["Gemini Flash", "Gemini Pro"] },
];

function ModelSelectorDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({ provider: "anthropic", name: "Claude Sonnet" });
  return (
    <ModelSelector open={open} onOpenChange={setOpen}>
      <ModelSelectorTrigger asChild>
        <Button variant="secondary">
          <ModelSelectorLogo provider={selected.provider} />
          <ModelSelectorName>{selected.name}</ModelSelectorName>
        </Button>
      </ModelSelectorTrigger>
      <ModelSelectorContent>
        <ModelSelectorInput placeholder="Search models…" />
        <ModelSelectorList>
          <ModelSelectorEmpty>No models found.</ModelSelectorEmpty>
          {modelGroups.map((group) => (
            <ModelSelectorGroup key={group.provider} heading={group.label}>
              {group.models.map((name) => (
                <ModelSelectorItem
                  key={name}
                  value={name}
                  onSelect={() => {
                    setSelected({ provider: group.provider, name });
                    setOpen(false);
                  }}
                >
                  <ModelSelectorLogo provider={group.provider} />
                  <ModelSelectorName>{name}</ModelSelectorName>
                  <ModelSelectorLogoGroup>
                    <ModelSelectorLogo provider={group.provider} />
                    <ModelSelectorLogo provider="vendlinc" />
                  </ModelSelectorLogoGroup>
                </ModelSelectorItem>
              ))}
            </ModelSelectorGroup>
          ))}
        </ModelSelectorList>
      </ModelSelectorContent>
    </ModelSelector>
  );
}

/* ── Question ──────────────────────────────────────────────────────────── */

function QuestionDemo({
  mode,
  withOptions = true,
  withInput = true,
}: {
  mode: "single" | "multiple";
  withOptions?: boolean;
  withInput?: boolean;
}) {
  const [answer, setAnswer] = useState<QuestionResponse | null>(null);
  return (
    <div className="flex w-full max-w-[32rem] flex-col gap-3">
      <Question
        selectionMode={mode}
        onSubmit={async (response) => {
          setAnswer(response);
        }}
      >
        <QuestionPrompt>
          {mode === "multiple" ? "What should the project include?" : "Which package manager?"}
        </QuestionPrompt>
        <QuestionDescription>
          {withOptions
            ? mode === "multiple"
              ? "Choose any features and add details if needed."
              : "Pick one. You can change it later."
            : "Answer in your own words."}
        </QuestionDescription>
        {withOptions ? (
          <QuestionOptions aria-label="Choices">
            {(mode === "multiple"
              ? ["Authentication", "Database", "Payments"]
              : ["bun", "pnpm", "npm"]
            ).map((value) => (
              <QuestionOption key={value} value={value.toLowerCase()}>
                {value}
              </QuestionOption>
            ))}
          </QuestionOptions>
        ) : null}
        {withInput ? (
          <QuestionInput aria-label="Additional requirements" placeholder="Add any details…" />
        ) : null}
        <QuestionActions>
          <QuestionSubmit>Answer</QuestionSubmit>
        </QuestionActions>
      </Question>
      {answer ? (
        <p className="m-0 text-[length:var(--text-sm)] text-ink-2">
          Response: {JSON.stringify(answer)}
        </p>
      ) : null}
    </div>
  );
}

/* ── Image ─────────────────────────────────────────────────────────────── */

function ImageDemo() {
  const [url] = useSwatches(1);
  const base64 = (url ?? "").split(",")[1] ?? "";
  return (
    <Image
      base64={base64}
      mediaType="image/png"
      alt="Generated sample"
      style={{ width: "14rem", aspectRatio: "1" }}
    />
  );
}

/* ── Chatbot ───────────────────────────────────────────────────────────── */

const chatModels = [
  { provider: "anthropic", name: "Claude Sonnet" },
  { provider: "openai", name: "GPT Large" },
  { provider: "google", name: "Gemini Pro" },
];

const cannedReplies = [
  "Good question. Here is a short answer:\n\n1. Start from the data you already have.\n2. Keep each step small enough to check.\n3. Write down what you decided and why.\n\nWant me to go deeper on any of these?",
  "Here is a snippet that shows the idea:\n\n```ts\nexport function clamp(value: number, min: number, max: number) {\n  return Math.min(Math.max(value, min), max);\n}\n```\n\nIt has no dependencies and works for any numbers.",
  "I can compare the options in a table:\n\n| Option | Cost | Effort |\n| --- | --- | --- |\n| Keep as is | Low | None |\n| Refactor | Medium | A day |\n| Rewrite | High | A week |",
];

const starters = ["Summarize the design tokens", "Write a clamp helper", "Compare my options"];

function ChatbotDemo() {
  const [messages, setMessages] = useState<UIMessage[]>(seedMessages);
  const [model, setModel] = useState(chatModels[1]!);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [text, setText] = useState("");
  const counter = useRef(0);

  const send = (message: PromptInputMessage) => {
    const body = message.text.trim();
    if (!body && message.files.length === 0) return;
    counter.current += 1;
    const turn = counter.current;
    const user: UIMessage = {
      id: `u-${turn}`,
      role: "user",
      parts: [
        ...message.files.map((file) => ({ ...file })),
        { type: "text", text: body || "Sent with attachments" },
      ],
    };
    const reply = textMessage(
      `a-${turn}`,
      "assistant",
      `${search ? "_Searched the web._\n\n" : ""}${cannedReplies[(turn - 1) % cannedReplies.length]}`,
    );
    setMessages((all) => [...all, user, reply]);
    setText("");
  };

  return (
    <div className="flex h-[36rem] w-full max-w-[44rem] flex-col gap-3">
      <Conversation className="vdc-sunken rounded-[var(--radius-3)]">
        <ConversationContent>
          {messages.length === 0 ? (
            <ConversationEmptyState
              icon={<MessageSquare aria-hidden="true" />}
              title="Start a conversation"
              description="Ask a question or pick a suggestion"
            />
          ) : (
            messages.map((message, index) => {
              const files = message.parts.filter((part) => part.type === "file") as {
                type: "file";
                url: string;
                mediaType: string;
                filename?: string;
              }[];
              const last = index === messages.length - 1;
              return (
                <Message from={message.role} key={message.id}>
                  {files.length > 0 ? (
                    <MessageAttachments>
                      {files.map((file) => (
                        <MessageAttachment key={file.url + (file.filename ?? "")} data={file} />
                      ))}
                    </MessageAttachments>
                  ) : null}
                  <MessageContent>
                    <MessageResponse>{textOf(message)}</MessageResponse>
                  </MessageContent>
                  {message.role === "assistant" && last ? (
                    <MessageActions>
                      <MessageAction tooltip="Retry" label="Retry">
                        <RefreshCcw aria-hidden="true" />
                      </MessageAction>
                      <MessageAction
                        tooltip="Copy"
                        label="Copy"
                        onClick={() => void navigator.clipboard.writeText(textOf(message))}
                      >
                        <Copy aria-hidden="true" />
                      </MessageAction>
                    </MessageActions>
                  ) : null}
                </Message>
              );
            })
          )}
        </ConversationContent>
        <ConversationDownload messages={messages} />
        <ConversationScrollButton />
      </Conversation>
      <Suggestions>
        {starters.map((entry) => (
          <Suggestion
            key={entry}
            suggestion={entry}
            onClick={(value) => send({ text: value, files: [] })}
          />
        ))}
      </Suggestions>
      <PromptInput onSubmit={send} multiple globalDrop>
        <PromptInputHeader>
          <PromptInputAttachments />
        </PromptInputHeader>
        <PromptInputBody>
          <PromptInputTextarea
            value={text}
            onChange={(event) => setText(event.currentTarget.value)}
            placeholder="Say something…"
          />
        </PromptInputBody>
        <PromptInputFooter>
          <PromptInputTools>
            <PromptInputActionMenu>
              <PromptInputActionMenuTrigger />
              <PromptInputActionMenuContent>
                <PromptInputActionAddAttachments />
              </PromptInputActionMenuContent>
            </PromptInputActionMenu>
            <PromptInputButton
              tooltip="Search the web"
              variant={search ? "secondary" : "ghost"}
              aria-pressed={search}
              onClick={() => setSearch(!search)}
            >
              <Globe aria-hidden="true" />
              <span>Search</span>
            </PromptInputButton>
            <ModelSelector open={pickerOpen} onOpenChange={setPickerOpen}>
              <ModelSelectorTrigger asChild>
                <PromptInputButton>
                  <ModelSelectorLogo provider={model.provider} />
                  <span>{model.name}</span>
                </PromptInputButton>
              </ModelSelectorTrigger>
              <ModelSelectorContent>
                <ModelSelectorInput placeholder="Search models…" />
                <ModelSelectorList>
                  <ModelSelectorEmpty>No models found.</ModelSelectorEmpty>
                  <ModelSelectorGroup heading="Models">
                    {chatModels.map((entry) => (
                      <ModelSelectorItem
                        key={entry.name}
                        value={entry.name}
                        onSelect={() => {
                          setModel(entry);
                          setPickerOpen(false);
                        }}
                      >
                        <ModelSelectorLogo provider={entry.provider} />
                        <ModelSelectorName>{entry.name}</ModelSelectorName>
                      </ModelSelectorItem>
                    ))}
                  </ModelSelectorGroup>
                </ModelSelectorList>
              </ModelSelectorContent>
            </ModelSelector>
          </PromptInputTools>
          <PromptInputSubmit disabled={!text.trim()} />
        </PromptInputFooter>
      </PromptInput>
    </div>
  );
}

function ShimmerDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Shimmer>Thinking about your question…</Shimmer>
      <Shimmer as="span" duration={1}>
        Searching the web
      </Shimmer>
      <Shimmer as="h3" spread={3}>
        Writing the answer
      </Shimmer>
    </div>
  );
}

function OpenInDemo() {
  return (
    <OpenIn query="How do I keep a chat scrolled to the newest message?">
      <OpenInTrigger />
      <OpenInContent>
        <OpenInLabel>Open this question in</OpenInLabel>
        <OpenInSeparator />
        <OpenInChatGPT />
        <OpenInClaude />
        <OpenInT3 />
        <OpenInScira />
        <OpenInv0 />
        <OpenInCursor />
      </OpenInContent>
    </OpenIn>
  );
}

/* ── Docs ──────────────────────────────────────────────────────────────── */

const divProps = {
  name: "…props",
  type: "HTMLAttributes<HTMLDivElement>",
  note: "Spread to the root.",
};

export const aiChatADocs: Doc[] = [
  {
    id: "conversation",
    group: GROUP,
    title: "Conversation",
    intro:
      "A scroll area for messages that sticks to the newest one while text arrives and lets go when the reader scrolls up. Built on use-stick-to-bottom.",
    sections: [
      {
        id: "default",
        title: "With scroll button and download",
        note: "Scroll up in the log to see the button that jumps back to the newest message.",
        demo: <ConversationDemo />,
        stage: "inset",
        code: `<Conversation>
  <ConversationContent>
    {messages.map((message) => (
      <Message from={message.role} key={message.id}>
        <MessageContent>
          <MessageResponse>{text}</MessageResponse>
        </MessageContent>
      </Message>
    ))}
  </ConversationContent>
  <ConversationDownload messages={messages} />
  <ConversationScrollButton />
</Conversation>`,
      },
      {
        id: "empty",
        title: "Empty state",
        demo: <ConversationEmptyDemo />,
        stage: "inset",
        code: `<Conversation>
  <ConversationContent>
    <ConversationEmptyState
      icon={<MessageSquare />}
      title="Start a conversation"
      description="Type a message below to begin chatting"
    />
  </ConversationContent>
</Conversation>`,
      },
    ],
    props: [
      {
        name: "Conversation · initial",
        type: '"instant" | "smooth" | …',
        fallback: "instant",
        note: "How the first scroll to the bottom behaves. Instant until motion is designed.",
      },
      {
        name: "Conversation · resize",
        type: '"instant" | "smooth" | …',
        fallback: "instant",
        note: "How the view follows content that grows.",
      },
      {
        name: "Conversation · contextRef / instance",
        type: "Ref<StickToBottomContext> / StickToBottomInstance",
        note: "Reach the scroll controls from outside.",
      },
      {
        name: "ConversationContent · children",
        type: "ReactNode | (context) => ReactNode",
        note: "Messages, or a render function that receives the scroll context.",
      },
      {
        name: "ConversationEmptyState · title",
        type: "string",
        fallback: "No messages yet",
        note: "Heading.",
      },
      {
        name: "ConversationEmptyState · description",
        type: "string",
        fallback: "Start a conversation to see messages here",
        note: "Supporting line.",
      },
      { name: "ConversationEmptyState · icon", type: "ReactNode", note: "Shown above the text." },
      {
        name: "ConversationScrollButton · label",
        type: "string",
        fallback: "Scroll to latest",
        note: "Screen reader name. Rendered only while the reader is away from the bottom.",
      },
      {
        name: "ConversationDownload · messages",
        type: "UIMessage[]",
        note: "Required. Messages written to the file.",
      },
      {
        name: "ConversationDownload · filename",
        type: "string",
        fallback: "conversation.md",
        note: "Name of the downloaded file.",
      },
      {
        name: "ConversationDownload · formatMessage",
        type: "(message, index) => string",
        note: "Custom Markdown for each message.",
      },
      {
        name: "messagesToMarkdown",
        type: "(messages, formatMessage?) => string",
        note: "The converter used by the download button.",
      },
    ],
  },
  {
    id: "message",
    group: GROUP,
    title: "Message",
    intro:
      "One chat message with a markdown response, actions, reply versions and file attachments. The user's text sits in a bubble at the end of the row; the assistant's text runs full width.",
    sections: [
      {
        id: "default",
        title: "Response with actions",
        demo: <MessageDemo />,
        code: `<Message from="assistant">
  <MessageContent>
    <MessageResponse>{markdown}</MessageResponse>
  </MessageContent>
</Message>
<MessageActions>
  <MessageAction tooltip="Retry" label="Retry"><RefreshCcw /></MessageAction>
  <MessageAction tooltip="Copy" label="Copy"><Copy /></MessageAction>
</MessageActions>`,
      },
      {
        id: "branches",
        title: "Branches",
        note: "Each child of MessageBranchContent is one version of the reply.",
        demo: <BranchDemo />,
        code: `<MessageBranch>
  <MessageBranchContent>
    {replies.map((reply) => (
      <Message from="assistant" key={reply}>…</Message>
    ))}
  </MessageBranchContent>
  <MessageToolbar>
    <MessageActions>…</MessageActions>
    <MessageBranchSelector>
      <MessageBranchPrevious />
      <MessageBranchPage />
      <MessageBranchNext />
    </MessageBranchSelector>
  </MessageToolbar>
</MessageBranch>`,
      },
      {
        id: "attachments",
        title: "Attachments in a message",
        demo: <MessageAttachmentDemo />,
        code: `<Message from="user">
  <MessageAttachments>
    <MessageAttachment data={{ type: "file", url, mediaType: "image/png", filename: "sketch.png" }} />
  </MessageAttachments>
  <MessageContent>…</MessageContent>
</Message>`,
      },
    ],
    props: [
      {
        name: "Message · from",
        type: '"user" | "assistant" | "system"',
        note: "Required. Sets alignment and styling.",
      },
      divProps,
      {
        name: "MessageResponse · children",
        type: "string",
        note: "Markdown. Half-written syntax is repaired, so it is safe mid-stream.",
      },
      {
        name: "MessageResponse · …props",
        type: "StreamdownProps",
        note: "components, plugins, allowedLinkPrefixes and the rest go to Streamdown. Code and table controls are off by default.",
      },
      { name: "MessageAction · tooltip", type: "string", note: "Shown on hover and focus." },
      {
        name: "MessageAction · label",
        type: "string",
        note: "Screen reader name. Falls back to tooltip.",
      },
      { name: "MessageAction · …props", type: "IconButtonProps", note: "Variant ghost, size sm." },
      {
        name: "MessageBranch · defaultBranch",
        type: "number",
        fallback: "0",
        note: "Version shown first.",
      },
      {
        name: "MessageBranch · onBranchChange",
        type: "(index: number) => void",
        note: "Called when the reader switches version.",
      },
      {
        name: "MessageBranchContent · children",
        type: "ReactNode[]",
        note: "One child per version. Only the active one is visible.",
      },
      {
        name: "MessageBranchSelector",
        type: "div",
        note: "Renders nothing while there is a single version.",
      },
      {
        name: "MessageBranchPrevious / Next / Page",
        type: "IconButton / span",
        note: "Wrap around at the ends.",
      },
      {
        name: "MessageToolbar",
        type: "div",
        note: "Actions on one side, branch selector on the other.",
      },
      {
        name: "MessageAttachment · data",
        type: "FilePart",
        note: "Required. Images show a thumbnail, other files an icon with the name.",
      },
      {
        name: "MessageAttachment · onRemove",
        type: "() => void",
        note: "Shows a remove button on hover when set.",
      },
    ],
  },
  {
    id: "prompt-input",
    group: GROUP,
    title: "Prompt Input",
    intro:
      "The message form: auto-growing textarea, file attachments with drag and drop, tools, a model select and a submit key that follows the chat status. Enter sends, Shift+Enter adds a line.",
    sections: [
      {
        id: "default",
        title: "Full input",
        note: "Drop files on the page, paste an image, or use the + menu. The status buttons change the submit key.",
        demo: <PromptInputDemo />,
        stage: "inset",
        code: `<PromptInput onSubmit={handleSubmit} multiple globalDrop>
  <PromptInputHeader>
    <PromptInputAttachments />
  </PromptInputHeader>
  <PromptInputBody>
    <PromptInputTextarea value={text} onChange={(e) => setText(e.currentTarget.value)} />
  </PromptInputBody>
  <PromptInputFooter>
    <PromptInputTools>
      <PromptInputActionMenu>
        <PromptInputActionMenuTrigger />
        <PromptInputActionMenuContent>
          <PromptInputActionAddAttachments />
          <PromptInputActionAddScreenshot />
        </PromptInputActionMenuContent>
      </PromptInputActionMenu>
      <PromptInputSpeechButton textareaRef={ref} onTranscriptionChange={setText} />
      <PromptInputButton tooltip={{ content: "Search", shortcut: "⌘K" }}>
        <Globe /> <span>Search</span>
      </PromptInputButton>
      <PromptInputSelect value={model} onValueChange={setModel}>…</PromptInputSelect>
    </PromptInputTools>
    <PromptInputSubmit status={status} />
  </PromptInputFooter>
</PromptInput>`,
      },
      {
        id: "limits",
        title: "File limits",
        note: "Accepts images only, at most two, each under 1 MB. Rejections reach onError.",
        demo: <PromptInputLimitsDemo />,
        stage: "inset",
        code: `<PromptInput accept="image/*" multiple maxFiles={2} maxFileSize={1_000_000} onError={(e) => show(e.code)} …>`,
      },
      {
        id: "provider",
        title: "Provider",
        note: "PromptInputProvider lifts the text and files out of the form, so other parts of the page can read and set them.",
        demo: <PromptInputProviderDemo />,
        stage: "inset",
        code: `<PromptInputProvider initialInput="Draft">
  <Controls />   {/* usePromptInputController() */}
  <PromptInput onSubmit={send}>…</PromptInput>
</PromptInputProvider>`,
      },
    ],
    props: [
      {
        name: "PromptInput · onSubmit",
        type: "(message: { text, files }, event) => void | Promise<void>",
        note: "Required. Files arrive as data URLs. The input clears once this settles; throw to keep the draft.",
      },
      {
        name: "PromptInput · accept",
        type: "string",
        note: "Accepted types, as for <input accept>.",
      },
      { name: "PromptInput · multiple", type: "boolean", note: "Allow more than one file." },
      {
        name: "PromptInput · globalDrop",
        type: "boolean",
        note: "Accept drops anywhere on the page.",
      },
      {
        name: "PromptInput · syncHiddenInput",
        type: "boolean",
        note: "Name the hidden file input and keep it in step for native form posts.",
      },
      {
        name: "PromptInput · maxFiles / maxFileSize",
        type: "number",
        note: "Limits. Size is in bytes.",
      },
      {
        name: "PromptInput · onError",
        type: '(error: { code: "max_files" | "max_file_size" | "accept", message }) => void',
        note: "Called when files are rejected.",
      },
      {
        name: "PromptInputTextarea",
        type: "textarea props",
        note: "Controlled by the provider when there is one. Backspace on an empty field removes the last file.",
      },
      {
        name: "PromptInputButton · tooltip",
        type: "string | { content, shortcut?, side? }",
        note: "A hint with an optional key. A string also names an icon-only button.",
      },
      {
        name: "PromptInputSubmit · status",
        type: "ChatStatus",
        fallback: "ready",
        note: "Picks the icon and the accessible name.",
      },
      {
        name: "PromptInputSelect…",
        type: "Select parts",
        note: "Select, SelectTrigger, SelectContent, SelectItem and SelectValue from VDC.",
      },
      {
        name: "PromptInputActionMenu…",
        type: "DropdownMenu parts",
        note: "Menu, trigger, content and items. AddAttachments and AddScreenshot take a label.",
      },
      {
        name: "PromptInputAttachments",
        type: "(file) => ReactNode",
        note: "Renders the waiting files as inline attachments.",
      },
      {
        name: "PromptInputSpeechButton · textareaRef",
        type: "RefObject<HTMLTextAreaElement>",
        note: "Dictation through the Web Speech API. Disabled where the browser has none.",
      },
      {
        name: "PromptInputSpeechButton · onTranscriptionChange",
        type: "(text: string) => void",
        note: "Receives the textarea text plus the new transcript.",
      },
      {
        name: "PromptInputHoverCard…, PromptInputTab…, PromptInputCommand…",
        type: "parts",
        note: "Building blocks for a context picker inside the input.",
      },
      { name: "PromptInputProvider · initialInput", type: "string", note: "Starting text." },
      {
        name: "usePromptInputAttachments()",
        type: "{ files, add, remove, clear, openFileDialog }",
        note: "Files of the nearest input.",
      },
      {
        name: "usePromptInputController()",
        type: "{ textInput, attachments }",
        note: "Only under a provider.",
      },
      {
        name: "usePromptInputReferencedSources()",
        type: "{ sources, add, remove, clear }",
        note: "Sources attached to the next message.",
      },
    ],
  },
  {
    id: "attachments",
    group: GROUP,
    title: "Attachments",
    intro:
      "Files and source documents in three layouts: thumbnails, inline badges and rows. The media type picks the preview.",
    sections: [
      {
        id: "grid",
        title: "Grid",
        note: "Hover a tile to reveal its remove button.",
        demo: <AttachmentsDemo variant="grid" />,
        code: `<Attachments variant="grid">
  {files.map((file) => (
    <Attachment key={file.id} data={file} onRemove={() => remove(file.id)}>
      <AttachmentPreview />
      <AttachmentRemove />
    </Attachment>
  ))}
</Attachments>`,
      },
      {
        id: "inline",
        title: "Inline",
        demo: <AttachmentsDemo variant="inline" />,
        code: `<Attachments variant="inline">
  <Attachment data={file} onRemove={…}>
    <AttachmentPreview />
    <AttachmentInfo />
    <AttachmentRemove />
  </Attachment>
</Attachments>`,
      },
      {
        id: "list",
        title: "List",
        demo: <AttachmentsDemo variant="list" />,
        code: `<Attachments variant="list">
  <Attachment data={file} onRemove={…}>
    <AttachmentPreview />
    <AttachmentInfo showMediaType />
    <AttachmentRemove />
  </Attachment>
</Attachments>`,
      },
      {
        id: "hover",
        title: "Hover preview",
        demo: <AttachmentHoverDemo />,
        code: `<AttachmentHoverCard>
  <AttachmentHoverCardTrigger asChild>
    <Attachment data={file}>…</Attachment>
  </AttachmentHoverCardTrigger>
  <AttachmentHoverCardContent><img src={file.url} alt="" /></AttachmentHoverCardContent>
</AttachmentHoverCard>`,
      },
    ],
    props: [
      {
        name: "Attachments · variant",
        type: '"grid" | "inline" | "list"',
        fallback: "grid",
        note: "Layout of every attachment inside.",
      },
      {
        name: "Attachment · data",
        type: "(FilePart | SourceDocumentPart) & { id }",
        note: "Required.",
      },
      { name: "Attachment · onRemove", type: "() => void", note: "Enables AttachmentRemove." },
      {
        name: "AttachmentPreview · fallbackIcon",
        type: "ReactNode",
        note: "Used when there is nothing to preview.",
      },
      {
        name: "AttachmentInfo · showMediaType",
        type: "boolean",
        fallback: "false",
        note: "Show the media type under the name.",
      },
      {
        name: "AttachmentRemove · label",
        type: "string",
        fallback: "Remove",
        note: "Screen reader name; the file name is appended.",
      },
      {
        name: "AttachmentHoverCard · openDelay / closeDelay",
        type: "number",
        fallback: "0",
        note: "Milliseconds.",
      },
      {
        name: "AttachmentHoverCardContent · align",
        type: '"start" | "center" | "end"',
        fallback: "start",
        note: "Alignment.",
      },
      {
        name: "getMediaCategory(data)",
        type: "MediaCategory",
        note: "image, video, audio, document, source or unknown.",
      },
      {
        name: "getAttachmentLabel(data)",
        type: "string",
        note: "File name, or a fallback such as Image.",
      },
    ],
  },
  {
    id: "suggestion",
    group: GROUP,
    title: "Suggestion",
    intro:
      "A row of ready-made prompts. It scrolls sideways when the row is wider than its container.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: <SuggestionDemo />,
        code: `<Suggestions>
  {list.map((text) => (
    <Suggestion key={text} suggestion={text} onClick={send} />
  ))}
</Suggestions>`,
      },
    ],
    props: [
      { name: "Suggestions", type: "ScrollArea props", note: "Horizontal scroll area." },
      {
        name: "Suggestion · suggestion",
        type: "string",
        note: "Required. Shown on the button and passed to onClick.",
      },
      {
        name: "Suggestion · onClick",
        type: "(suggestion: string) => void",
        note: "Called with the text.",
      },
      {
        name: "Suggestion · variant / size",
        type: "ButtonProps",
        fallback: "secondary / sm",
        note: "Button style.",
      },
    ],
  },
  {
    id: "model-selector",
    group: GROUP,
    title: "Model Selector",
    intro:
      "A searchable list of models in a dialog, grouped by provider. Built on VDC Dialog and Command, so arrow keys and type-ahead work.",
    sections: [
      {
        id: "default",
        title: "Grouped by provider",
        note: "The logo is a placeholder: a round chip with the provider's first letter.",
        demo: <ModelSelectorDemo />,
        code: `<ModelSelector open={open} onOpenChange={setOpen}>
  <ModelSelectorTrigger asChild><Button>…</Button></ModelSelectorTrigger>
  <ModelSelectorContent>
    <ModelSelectorInput placeholder="Search models…" />
    <ModelSelectorList>
      <ModelSelectorEmpty>No models found.</ModelSelectorEmpty>
      <ModelSelectorGroup heading="Anthropic">
        <ModelSelectorItem value="Claude Sonnet" onSelect={pick}>
          <ModelSelectorLogo provider="anthropic" />
          <ModelSelectorName>Claude Sonnet</ModelSelectorName>
        </ModelSelectorItem>
      </ModelSelectorGroup>
    </ModelSelectorList>
  </ModelSelectorContent>
</ModelSelector>`,
      },
    ],
    props: [
      {
        name: "ModelSelector",
        type: "Dialog props",
        note: "open, onOpenChange and the rest of Dialog.",
      },
      {
        name: "ModelSelectorContent · title",
        type: "ReactNode",
        fallback: "Model Selector",
        note: "Names the dialog for screen readers. Not drawn.",
      },
      {
        name: "ModelSelectorLogo · provider",
        type: "string",
        note: "Required. Provider id such as openai.",
      },
      {
        name: "ModelSelectorInput / List / Empty / Group / Item / Shortcut / Separator",
        type: "Command parts",
        note: "The matching Command part.",
      },
      { name: "ModelSelectorLogoGroup", type: "div", note: "Overlaps several logos." },
      { name: "ModelSelectorName", type: "span", note: "Model name, truncated." },
    ],
  },
  {
    id: "question",
    group: GROUP,
    title: "Question",
    intro:
      "A form that pauses an AI workflow to ask for choices, free text, or both. The submit key stays off until there is an answer.",
    sections: [
      {
        id: "single",
        title: "Single select",
        demo: <QuestionDemo mode="single" withInput={false} />,
        code: `<Question onSubmit={({ selectedValues, text }) => reply(selectedValues, text)}>
  <QuestionPrompt>Which package manager?</QuestionPrompt>
  <QuestionOptions aria-label="Choices">
    <QuestionOption value="bun">bun</QuestionOption>
    <QuestionOption value="pnpm">pnpm</QuestionOption>
  </QuestionOptions>
  <QuestionActions><QuestionSubmit>Answer</QuestionSubmit></QuestionActions>
</Question>`,
      },
      {
        id: "multiple",
        title: "Multi-select with text",
        demo: <QuestionDemo mode="multiple" />,
        code: `<Question selectionMode="multiple" onSubmit={…}>
  <QuestionPrompt>What should the project include?</QuestionPrompt>
  <QuestionOptions>…</QuestionOptions>
  <QuestionInput placeholder="Add any details…" />
  <QuestionActions><QuestionSubmit /></QuestionActions>
</Question>`,
      },
      {
        id: "freeform",
        title: "Freeform",
        demo: <QuestionDemo mode="single" withOptions={false} />,
        code: `<Question onSubmit={…}>
  <QuestionPrompt>…</QuestionPrompt>
  <QuestionInput aria-label="Answer" />
  <QuestionActions><QuestionSubmit /></QuestionActions>
</Question>`,
      },
    ],
    props: [
      {
        name: "Question · selectionMode",
        type: '"single" | "multiple"',
        fallback: "single",
        note: "Radio-like or checkbox-like choices.",
      },
      {
        name: "Question · value / defaultValue",
        type: "{ selectedValues: string[]; text: string }",
        note: "Controlled or initial draft.",
      },
      {
        name: "Question · onValueChange",
        type: "(value: QuestionValue) => void",
        note: "Called on every change.",
      },
      {
        name: "Question · onSubmit",
        type: "(response: { selectedValues, text? }, event) => void | Promise<void>",
        note: "Text is trimmed and omitted when blank.",
      },
      {
        name: "Question · disabled",
        type: "boolean",
        fallback: "false",
        note: "Disables the options, the input and the submit key.",
      },
      {
        name: "QuestionOption · value",
        type: "string",
        note: "Required. Lands in selectedValues.",
      },
      {
        name: "QuestionOptions",
        type: "ToggleGroup props",
        note: "Arrow keys move between options.",
      },
      {
        name: "QuestionInput / QuestionPrompt / QuestionDescription / QuestionActions",
        type: "native props",
        note: "Spread to textarea, p, p and div.",
      },
      {
        name: "QuestionSubmit",
        type: "ButtonProps",
        note: "Disabled while the answer is empty or the response is pending.",
      },
    ],
  },
  {
    id: "shimmer",
    group: GROUP,
    title: "Shimmer",
    intro:
      "Text for a state that is still working. It is a static, dimmed ink for now; duration and spread are stored as CSS variables for the motion pass.",
    sections: [
      {
        id: "default",
        title: "Elements",
        demo: <ShimmerDemo />,
        code: `<Shimmer>Thinking about your question…</Shimmer>
<Shimmer as="span" duration={1}>Searching the web</Shimmer>`,
      },
    ],
    props: [
      { name: "children", type: "string", note: "Required. The text." },
      { name: "as", type: "ElementType", fallback: "p", note: "Element to render." },
      {
        name: "duration",
        type: "number",
        fallback: "2",
        note: "Seconds per sweep. Reserved for motion.",
      },
      {
        name: "spread",
        type: "number",
        fallback: "2",
        note: "Highlight width as a multiple of text length. Reserved for motion.",
      },
    ],
  },
  {
    id: "open-in-chat",
    group: GROUP,
    title: "Open In Chat",
    intro: "A menu that sends one query to other AI chat apps in a new tab.",
    sections: [
      {
        id: "default",
        title: "All platforms",
        demo: <OpenInDemo />,
        code: `<OpenIn query="How do I keep a chat scrolled?">
  <OpenInTrigger />
  <OpenInContent>
    <OpenInLabel>Open this question in</OpenInLabel>
    <OpenInSeparator />
    <OpenInChatGPT />
    <OpenInClaude />
  </OpenInContent>
</OpenIn>`,
      },
    ],
    props: [
      {
        name: "OpenIn · query",
        type: "string",
        note: "Required. Encoded into each platform's URL.",
      },
      {
        name: "OpenInTrigger · children",
        type: "ReactNode",
        fallback: "Open in chat button",
        note: "Custom trigger.",
      },
      {
        name: "OpenInChatGPT / Claude / T3 / Scira / v0 / Cursor",
        type: "DropdownMenuItem props",
        note: "Each opens its platform in a new tab.",
      },
      {
        name: "OpenInItem / Label / Separator",
        type: "menu parts",
        note: "Build your own entries.",
      },
    ],
  },
  {
    id: "ai-image",
    group: GROUP,
    title: "Image",
    intro: "Shows an AI-generated image from its base64 data and media type.",
    sections: [
      {
        id: "default",
        title: "Generated image",
        note: "The sample is painted from the active theme's tokens.",
        demo: <ImageDemo />,
        code: `<Image base64={image.base64} mediaType={image.mediaType} alt="A city at sunset" />`,
      },
    ],
    props: [
      { name: "base64", type: "string", note: "Required. Image data without the data: prefix." },
      { name: "mediaType", type: "string", note: "Required. For example image/png." },
      {
        name: "uint8Array",
        type: "Uint8Array",
        note: "Accepted so a generated image can be spread in; not used.",
      },
      { name: "alt", type: "string", note: "Required. Describes the image." },
    ],
  },
  {
    id: "chatbot",
    group: GROUP,
    title: "Chatbot",
    intro:
      "A whole chat built from the parts above. Sending appends your message and a canned reply; there is no model and no network call.",
    sections: [
      {
        id: "default",
        title: "Complete chat",
        note: "Try a suggestion, attach a file, switch the model, or scroll up and use the jump button.",
        demo: <ChatbotDemo />,
        stage: "inset",
        code: `<Conversation>
  <ConversationContent>{messages.map(renderMessage)}</ConversationContent>
  <ConversationDownload messages={messages} />
  <ConversationScrollButton />
</Conversation>
<Suggestions>…</Suggestions>
<PromptInput onSubmit={send} multiple globalDrop>
  <PromptInputHeader><PromptInputAttachments /></PromptInputHeader>
  <PromptInputBody><PromptInputTextarea /></PromptInputBody>
  <PromptInputFooter>
    <PromptInputTools>… <ModelSelector>…</ModelSelector></PromptInputTools>
    <PromptInputSubmit />
  </PromptInputFooter>
</PromptInput>`,
      },
    ],
  },
];
