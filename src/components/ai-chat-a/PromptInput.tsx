import {
  Children,
  Fragment,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentProps,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { ArrowUp, Camera, LoaderCircle, Mic, Paperclip, Plus, Square, X } from "lucide-react";
import { cx } from "../../cx";
import { Button, IconButton } from "../Button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../forms-b/Command";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../forms-b/Select";
import { Kbd } from "../feedback/Kbd";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../overlay/DropdownMenu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../overlay/HoverCard";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";
import {
  Attachment,
  AttachmentInfo,
  AttachmentPreview,
  AttachmentRemove,
  Attachments,
} from "./Attachments";
import type { ChatStatus, FilePart, SourceDocumentPart } from "./types";

/* ── Types ─────────────────────────────────────────────────────────────── */

/** A file waiting in the input. `file` is the original object, kept for form posts. */
export type PromptInputFile = FilePart & { id: string; file?: File };

export type PromptInputMessage = {
  text: string;
  files: FilePart[];
};

export type PromptInputErrorCode = "max_files" | "max_file_size" | "accept";

export type PromptInputError = { code: PromptInputErrorCode; message: string };

export type PromptInputAttachmentsController = {
  files: PromptInputFile[];
  add: (files: File[] | FileList) => void;
  remove: (id: string) => void;
  clear: () => void;
  openFileDialog: () => void;
};

export type PromptInputReferencedSource = SourceDocumentPart & { id: string };

export type PromptInputReferencedSourcesController = {
  sources: PromptInputReferencedSource[];
  add: (sources: PromptInputReferencedSource | PromptInputReferencedSource[]) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export type PromptInputController = {
  textInput: { value: string; setInput: (value: string) => void; clear: () => void };
  attachments: PromptInputAttachmentsController;
};

type AttachmentOptions = {
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxFileSize?: number;
  onError?: (error: PromptInputError) => void;
};

/* ── Attachment state ──────────────────────────────────────────────────── */

function matchesAccept(file: File, accept?: string) {
  if (!accept || accept.trim() === "") return true;
  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

function revoke(file: PromptInputFile) {
  if (file.url.startsWith("blob:")) URL.revokeObjectURL(file.url);
}

function useAttachmentState() {
  const [files, setFiles] = useState<PromptInputFile[]>([]);
  const filesRef = useRef<PromptInputFile[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const optionsRef = useRef<AttachmentOptions>({});

  const commit = useCallback((next: PromptInputFile[]) => {
    filesRef.current = next;
    setFiles(next);
  }, []);

  const add = useCallback(
    (incoming: File[] | FileList) => {
      const options = optionsRef.current;
      let list = Array.from(incoming);
      if (list.length === 0) return;

      const accepted = list.filter((file) => matchesAccept(file, options.accept));
      if (accepted.length < list.length) {
        options.onError?.({ code: "accept", message: "Some files are not an accepted type." });
      }
      list = accepted;

      if (options.maxFileSize !== undefined) {
        const limit = options.maxFileSize;
        const small = list.filter((file) => file.size <= limit);
        if (small.length < list.length) {
          options.onError?.({ code: "max_file_size", message: "Some files are too large." });
        }
        list = small;
      }

      const current = options.multiple ? filesRef.current : [];
      if (options.maxFiles !== undefined) {
        const room = Math.max(0, options.maxFiles - current.length);
        if (list.length > room) {
          options.onError?.({ code: "max_files", message: "Too many files." });
          list = list.slice(0, room);
        }
      }
      if (!options.multiple) list = list.slice(0, 1);
      if (list.length === 0) return;

      if (!options.multiple) filesRef.current.forEach(revoke);
      commit([
        ...current,
        ...list.map<PromptInputFile>((file) => ({
          id: crypto.randomUUID(),
          type: "file",
          url: URL.createObjectURL(file),
          mediaType: file.type,
          filename: file.name,
          file,
        })),
      ]);
    },
    [commit],
  );

  const remove = useCallback(
    (id: string) => {
      const found = filesRef.current.find((file) => file.id === id);
      if (found) revoke(found);
      commit(filesRef.current.filter((file) => file.id !== id));
    },
    [commit],
  );

  const clear = useCallback(() => {
    filesRef.current.forEach(revoke);
    commit([]);
  }, [commit]);

  const openFileDialog = useCallback(() => inputRef.current?.click(), []);

  useEffect(() => () => filesRef.current.forEach(revoke), []);

  const controller: PromptInputAttachmentsController = {
    files,
    add,
    remove,
    clear,
    openFileDialog,
  };
  return { controller, inputRef, optionsRef };
}

/* ── Contexts and hooks ────────────────────────────────────────────────── */

type ProviderValue = PromptInputController & {
  inputRef: RefObject<HTMLInputElement | null>;
  optionsRef: RefObject<AttachmentOptions>;
};

const ProviderContext = createContext<ProviderValue | null>(null);
const AttachmentsContext = createContext<PromptInputAttachmentsController | null>(null);
const SourcesContext = createContext<PromptInputReferencedSourcesController | null>(null);

/** The files in the nearest PromptInput, or in a PromptInputProvider above it. */
export function usePromptInputAttachments() {
  const local = useContext(AttachmentsContext);
  const provider = useContext(ProviderContext);
  const found = local ?? provider?.attachments;
  if (!found) {
    throw new Error("usePromptInputAttachments needs a PromptInput or PromptInputProvider");
  }
  return found;
}

/** Text and files, lifted out of PromptInput. Only works under PromptInputProvider. */
export function usePromptInputController(): PromptInputController {
  const provider = useContext(ProviderContext);
  if (!provider) throw new Error("usePromptInputController needs a PromptInputProvider");
  return { textInput: provider.textInput, attachments: provider.attachments };
}

export function useProviderAttachments() {
  const provider = useContext(ProviderContext);
  if (!provider) throw new Error("useProviderAttachments needs a PromptInputProvider");
  return provider.attachments;
}

export function usePromptInputReferencedSources() {
  const sources = useContext(SourcesContext);
  if (!sources) throw new Error("usePromptInputReferencedSources needs a PromptInput");
  return sources;
}

export type PromptInputProviderProps = {
  initialInput?: string;
  children?: ReactNode;
};

/** Optional. Lifts the text and files out of PromptInput so other parts of the page can read them. */
export function PromptInputProvider({ initialInput = "", children }: PromptInputProviderProps) {
  const [value, setValue] = useState(initialInput);
  const { controller, inputRef, optionsRef } = useAttachmentState();
  const clear = useCallback(() => setValue(""), []);
  return (
    <ProviderContext.Provider
      value={{
        textInput: { value, setInput: setValue, clear },
        attachments: controller,
        inputRef,
        optionsRef,
      }}
    >
      {children}
    </ProviderContext.Provider>
  );
}

/* ── PromptInput ───────────────────────────────────────────────────────── */

async function toDataPart(file: PromptInputFile): Promise<FilePart> {
  const { id: _id, file: _file, ...part } = file;
  if (!part.url.startsWith("blob:")) return part;
  try {
    const blob = await (await fetch(part.url)).blob();
    const url = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    return { ...part, url };
  } catch {
    return part;
  }
}

const hasFiles = (event: DragEvent | globalThis.DragEvent) =>
  Array.from(event.dataTransfer?.types ?? []).includes("Files");

export type PromptInputProps = Omit<ComponentProps<"form">, "onSubmit" | "onError"> & {
  /** Called with the text and files. Return a promise to keep the input until it settles. */
  onSubmit: (
    message: PromptInputMessage,
    event: FormEvent<HTMLFormElement>,
  ) => void | Promise<void>;
  /** File types to accept, as for `<input accept>`. Any type when unset. */
  accept?: string;
  multiple?: boolean;
  /** Accept files dropped anywhere on the page. */
  globalDrop?: boolean;
  /** Render a named hidden file input so a native form post carries the files. */
  syncHiddenInput?: boolean;
  maxFiles?: number;
  /** Bytes. */
  maxFileSize?: number;
  onError?: (error: PromptInputError) => void;
};

export function PromptInput({
  onSubmit,
  accept,
  multiple,
  globalDrop,
  syncHiddenInput,
  maxFiles,
  maxFileSize,
  onError,
  className,
  children,
  ...rest
}: PromptInputProps) {
  const provider = useContext(ProviderContext);
  const local = useAttachmentState();
  const attachments = provider ? provider.attachments : local.controller;
  const inputRef = provider ? provider.inputRef : local.inputRef;
  const optionsRef = provider ? provider.optionsRef : local.optionsRef;
  optionsRef.current = { accept, multiple, maxFiles, maxFileSize, onError };

  const [sources, setSources] = useState<PromptInputReferencedSource[]>([]);
  const sourcesController: PromptInputReferencedSourcesController = {
    sources,
    add: (added) =>
      setSources((current) => [...current, ...(Array.isArray(added) ? added : [added])]),
    remove: (id) => setSources((current) => current.filter((source) => source.id !== id)),
    clear: () => setSources([]),
  };

  const addFiles = attachments.add;
  useEffect(() => {
    if (!globalDrop) return;
    const over = (event: globalThis.DragEvent) => {
      if (hasFiles(event)) event.preventDefault();
    };
    const drop = (event: globalThis.DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      if (event.dataTransfer?.files.length) addFiles(event.dataTransfer.files);
    };
    document.addEventListener("dragover", over);
    document.addEventListener("drop", drop);
    return () => {
      document.removeEventListener("dragover", over);
      document.removeEventListener("drop", drop);
    };
  }, [globalDrop, addFiles]);

  /* Keep the named hidden input in step with the file list for native form posts. */
  useEffect(() => {
    const input = inputRef.current;
    if (!syncHiddenInput || !input) return;
    const transfer = new DataTransfer();
    for (const item of attachments.files) if (item.file) transfer.items.add(item.file);
    input.files = transfer.files;
  }, [syncHiddenInput, attachments.files, inputRef]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    if (input.files) attachments.add(input.files);
    if (!syncHiddenInput) input.value = "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = provider
      ? provider.textInput.value
      : String(new FormData(form).get("message") ?? "");
    const files = await Promise.all(attachments.files.map(toDataPart));
    try {
      await onSubmit({ text, files }, event);
      attachments.clear();
      if (provider) provider.textInput.clear();
      else form.reset();
      setSources([]);
    } catch {
      /* The caller rejected the message, so keep the draft. */
    }
  };

  return (
    <AttachmentsContext.Provider value={attachments}>
      <SourcesContext.Provider value={sourcesController}>
        <form
          {...rest}
          className={cx("vdc-prompt-input", className)}
          onSubmit={handleSubmit}
          onDragOver={(event) => {
            if (hasFiles(event)) event.preventDefault();
          }}
          onDrop={(event) => {
            if (!hasFiles(event)) return;
            event.preventDefault();
            if (!globalDrop && event.dataTransfer.files.length) {
              attachments.add(event.dataTransfer.files);
            }
          }}
        >
          <input
            ref={inputRef}
            type="file"
            hidden
            aria-hidden="true"
            tabIndex={-1}
            multiple={multiple}
            accept={accept}
            name={syncHiddenInput ? "attachments" : undefined}
            onChange={handleChange}
          />
          {children}
        </form>
      </SourcesContext.Provider>
    </AttachmentsContext.Provider>
  );
}

/* ── Layout parts ──────────────────────────────────────────────────────── */

export function PromptInputHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-header", className)} />;
}

export function PromptInputBody({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-body", className)} />;
}

export function PromptInputFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-footer", className)} />;
}

/** The same row as PromptInputFooter, under its older name. */
export const PromptInputToolbar = PromptInputFooter;

export function PromptInputTools({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-tools", className)} />;
}

/* ── Textarea ──────────────────────────────────────────────────────────── */

export type PromptInputTextareaProps = ComponentProps<"textarea">;

/** Enter sends, Shift+Enter adds a line. Backspace on an empty field removes the last file. */
export function PromptInputTextarea({
  className,
  placeholder = "What would you like to know?",
  onChange,
  onKeyDown,
  onPaste,
  value,
  ...rest
}: PromptInputTextareaProps) {
  const provider = useContext(ProviderContext);
  const attachments = usePromptInputAttachments();
  const [composing, setComposing] = useState(false);

  const controlled =
    value !== undefined ? { value } : provider ? { value: provider.textInput.value } : {};

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "Enter") {
      if (composing || event.nativeEvent.isComposing || event.shiftKey) return;
      event.preventDefault();
      const form = event.currentTarget.form;
      const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (submit?.disabled) return;
      form?.requestSubmit();
      return;
    }
    if (
      event.key === "Backspace" &&
      event.currentTarget.value === "" &&
      attachments.files.length > 0
    ) {
      event.preventDefault();
      const last = attachments.files.at(-1);
      if (last) attachments.remove(last.id);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    onPaste?.(event);
    if (event.defaultPrevented) return;
    const files = Array.from(event.clipboardData.items)
      .filter((item) => item.kind === "file")
      .map((item) => item.getAsFile())
      .filter((file): file is File => file !== null);
    if (files.length > 0) {
      event.preventDefault();
      attachments.add(files);
    }
  };

  return (
    <textarea
      name="message"
      rows={1}
      placeholder={placeholder}
      {...rest}
      {...controlled}
      className={cx("vdc-prompt-input-textarea", className)}
      onChange={(event) => {
        provider?.textInput.setInput(event.currentTarget.value);
        onChange?.(event);
      }}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      onCompositionStart={() => setComposing(true)}
      onCompositionEnd={() => setComposing(false)}
    />
  );
}

/* ── Buttons ───────────────────────────────────────────────────────────── */

export type PromptInputButtonTooltip =
  | string
  | { content: ReactNode; shortcut?: string; side?: "top" | "right" | "bottom" | "left" };

export type PromptInputButtonProps = ComponentProps<typeof Button> & {
  tooltip?: PromptInputButtonTooltip;
};

/** A toolbar button. A lone icon child makes it square; give it `aria-label` or a string tooltip. */
export function PromptInputButton({
  tooltip,
  variant = "ghost",
  size = "sm",
  children,
  ...rest
}: PromptInputButtonProps) {
  const only = Children.toArray(children);
  const iconOnly = only.length === 1 && isValidElement(only[0]);
  const content = typeof tooltip === "string" ? tooltip : tooltip?.content;
  const name = rest["aria-label"] ?? (typeof content === "string" ? content : undefined);
  const button = (
    <Button
      {...rest}
      variant={variant}
      size={size}
      aria-label={name}
      data-icon-only={iconOnly ? "" : undefined}
    >
      {children}
    </Button>
  );
  if (!tooltip) return button;
  const detail: Exclude<PromptInputButtonTooltip, string> =
    typeof tooltip === "string" ? { content: tooltip } : tooltip;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side={detail.side ?? "top"}>
        {content}
        {detail.shortcut ? (
          <>
            {" "}
            <Kbd>{detail.shortcut}</Kbd>
          </>
        ) : null}
      </TooltipContent>
    </Tooltip>
  );
}

export type PromptInputSubmitProps = ComponentProps<typeof Button> & {
  status?: ChatStatus;
};

const submitLabel = {
  ready: "Send",
  submitted: "Sending",
  streaming: "Stop",
  error: "Retry",
} as const;

/** The send key. Its icon and name follow the chat status. */
export function PromptInputSubmit({
  status = "ready",
  variant = "primary",
  size = "sm",
  className,
  children,
  ...rest
}: PromptInputSubmitProps) {
  const icon =
    status === "submitted" ? (
      <LoaderCircle aria-hidden="true" />
    ) : status === "streaming" ? (
      <Square aria-hidden="true" />
    ) : status === "error" ? (
      <X aria-hidden="true" />
    ) : (
      <ArrowUp aria-hidden="true" />
    );
  return (
    <Button
      aria-label={submitLabel[status]}
      type="submit"
      {...rest}
      variant={variant}
      size={size}
      data-icon-only=""
      data-status={status}
      className={cx("vdc-prompt-input-submit", className)}
    >
      {children ?? icon}
    </Button>
  );
}

/* ── Select ────────────────────────────────────────────────────────────── */

export const PromptInputSelect = Select;
export const PromptInputSelectValue = SelectValue;

export function PromptInputSelectTrigger({
  className,
  size = "sm",
  ...rest
}: ComponentProps<typeof SelectTrigger>) {
  return (
    <SelectTrigger {...rest} size={size} className={cx("vdc-prompt-input-select", className)} />
  );
}

export const PromptInputSelectContent = SelectContent;
export const PromptInputSelectItem = SelectItem;

/* ── Action menu ───────────────────────────────────────────────────────── */

export const PromptInputActionMenu = DropdownMenu;

export type PromptInputActionMenuTriggerProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & {
  label?: string;
  children?: ReactNode;
};

export function PromptInputActionMenuTrigger({
  className,
  children,
  label = "More actions",
  ...rest
}: PromptInputActionMenuTriggerProps) {
  return (
    <DropdownMenuTrigger asChild>
      <IconButton {...rest} size="sm" label={label} className={className}>
        {children ?? <Plus aria-hidden="true" />}
      </IconButton>
    </DropdownMenuTrigger>
  );
}

export function PromptInputActionMenuContent({
  align = "start",
  side = "top",
  ...rest
}: ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent {...rest} align={align} side={side} />;
}

export const PromptInputActionMenuItem = DropdownMenuItem;

export type PromptInputActionItemProps = ComponentProps<typeof DropdownMenuItem> & {
  label?: string;
};

export function PromptInputActionAddAttachments({
  label = "Add photos or files",
  onSelect,
  ...rest
}: PromptInputActionItemProps) {
  const attachments = usePromptInputAttachments();
  return (
    <DropdownMenuItem
      {...rest}
      onSelect={(event) => {
        onSelect?.(event);
        attachments.openFileDialog();
      }}
    >
      <Paperclip aria-hidden="true" />
      {label}
    </DropdownMenuItem>
  );
}

export function PromptInputActionAddScreenshot({
  label = "Take screenshot",
  onSelect,
  ...rest
}: PromptInputActionItemProps) {
  const attachments = usePromptInputAttachments();
  const supported =
    typeof navigator !== "undefined" &&
    typeof navigator.mediaDevices?.getDisplayMedia === "function";

  const capture = async () => {
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      const video = document.createElement("video");
      video.srcObject = stream;
      video.muted = true;
      await video.play();
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d")?.drawImage(video, 0, 0);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (blob) {
        attachments.add([new File([blob], `screenshot-${Date.now()}.png`, { type: "image/png" })]);
      }
    } catch {
      /* The reader cancelled the share prompt. */
    } finally {
      stream?.getTracks().forEach((track) => track.stop());
    }
  };

  return (
    <DropdownMenuItem
      {...rest}
      disabled={rest.disabled || !supported}
      onSelect={(event) => {
        onSelect?.(event);
        void capture();
      }}
    >
      <Camera aria-hidden="true" />
      {label}
    </DropdownMenuItem>
  );
}

/* ── Attachments row ───────────────────────────────────────────────────── */

export function PromptInputAttachment({ data }: { data: PromptInputFile }) {
  const attachments = usePromptInputAttachments();
  return (
    <Attachment data={data} onRemove={() => attachments.remove(data.id)}>
      <AttachmentPreview />
      <AttachmentInfo />
      <AttachmentRemove />
    </Attachment>
  );
}

export type PromptInputAttachmentsProps = Omit<ComponentProps<typeof Attachments>, "children"> & {
  /** Render each file yourself. Defaults to a preview with a remove button. */
  children?: (file: PromptInputFile) => ReactNode;
};

/** The files waiting in the input, as inline attachments. Renders nothing when empty. */
export function PromptInputAttachments({
  children,
  variant = "inline",
  ...rest
}: PromptInputAttachmentsProps) {
  const attachments = usePromptInputAttachments();
  if (attachments.files.length === 0) return null;
  return (
    <Attachments {...rest} variant={variant}>
      {attachments.files.map((file) => (
        <Fragment key={file.id}>
          {children ? children(file) : <PromptInputAttachment data={file} />}
        </Fragment>
      ))}
    </Attachments>
  );
}

/* ── Hover card, tabs and command: a context picker inside the input ───── */

export function PromptInputHoverCard({
  openDelay = 0,
  closeDelay = 0,
  ...rest
}: ComponentProps<typeof HoverCard>) {
  return <HoverCard openDelay={openDelay} closeDelay={closeDelay} {...rest} />;
}

export const PromptInputHoverCardTrigger = HoverCardTrigger;

export function PromptInputHoverCardContent({
  align = "start",
  ...rest
}: ComponentProps<typeof HoverCardContent>) {
  return <HoverCardContent {...rest} align={align} />;
}

export function PromptInputTabsList({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-tabs", className)} />;
}

export function PromptInputTab({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-tab", className)} />;
}

export function PromptInputTabLabel({ className, ...rest }: ComponentProps<"h3">) {
  return <h3 {...rest} className={cx("vdc-prompt-input-tab-label vdc-label", className)} />;
}

export function PromptInputTabBody({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-tab-body", className)} />;
}

export function PromptInputTabItem({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prompt-input-tab-item", className)} />;
}

export function PromptInputCommand({ className, ...rest }: ComponentProps<typeof Command>) {
  return <Command {...rest} className={cx("vdc-prompt-input-command", className)} />;
}

export const PromptInputCommandInput = CommandInput;
export const PromptInputCommandList = CommandList;
export const PromptInputCommandEmpty = CommandEmpty;
export const PromptInputCommandGroup = CommandGroup;
export const PromptInputCommandItem = CommandItem;
export const PromptInputCommandSeparator = CommandSeparator;

/* ── Speech ────────────────────────────────────────────────────────────── */

type RecognitionResult = { 0: { transcript: string }; isFinal: boolean; length: number };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type Recognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  onresult: ((event: RecognitionEvent) => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionConstructor = new () => Recognition;

function getRecognition(): RecognitionConstructor | undefined {
  if (typeof window === "undefined") return undefined;
  const host = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return host.SpeechRecognition ?? host.webkitSpeechRecognition;
}

export type PromptInputSpeechButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  /** The textarea that receives the transcript. */
  textareaRef?: RefObject<HTMLTextAreaElement | null>;
  /** Called with the new text for the textarea after each final result. */
  onTranscriptionChange?: (text: string) => void;
  lang?: string;
};

/** Dictation through the browser's Web Speech API. Disabled where the browser has none. */
export function PromptInputSpeechButton({
  textareaRef,
  onTranscriptionChange,
  lang = "en-US",
  className,
  children,
  ...rest
}: PromptInputSpeechButtonProps) {
  const Recognizer = getRecognition();
  const [listening, setListening] = useState(false);
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => () => recognition.current?.stop(), []);

  const toggle = () => {
    if (!Recognizer) return;
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const next = new Recognizer();
    next.continuous = true;
    next.interimResults = true;
    next.lang = lang;
    next.onstart = () => setListening(true);
    next.onend = () => setListening(false);
    next.onerror = () => setListening(false);
    next.onresult = (event) => {
      let finalText = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result?.isFinal) finalText += result[0].transcript;
      }
      const target = textareaRef?.current;
      if (finalText && target) {
        const merged = `${target.value}${target.value ? " " : ""}${finalText.trim()}`;
        onTranscriptionChange?.(merged);
      }
    };
    recognition.current = next;
    next.start();
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      data-icon-only=""
      aria-label={listening ? "Stop dictation" : "Start dictation"}
      aria-pressed={listening}
      {...rest}
      disabled={rest.disabled || !Recognizer}
      className={cx("vdc-prompt-input-speech", className)}
      data-listening={listening ? "" : undefined}
      onClick={toggle}
    >
      {children ?? <Mic aria-hidden="true" />}
    </Button>
  );
}
