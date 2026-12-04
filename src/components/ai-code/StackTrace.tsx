import { createContext, useContext, useMemo, type ComponentProps } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Collapsible, CollapsibleContent } from "../nav/Collapsible";
import { useControllable, useCopy } from "./hooks";

export type StackFrame = {
  raw: string;
  functionName?: string;
  filePath?: string;
  line?: number;
  column?: number;
  /** True for `node_modules` and `node:` frames. */
  internal: boolean;
};

export type ParsedStackTrace = {
  errorType?: string;
  errorMessage: string;
  frames: StackFrame[];
};

const frameWithName = /^at\s+(.+?)\s+\((.+?)(?::(\d+))?(?::(\d+))?\)$/;
const frameBare = /^at\s+(.+?)(?::(\d+))?(?::(\d+))?$/;

/** Parses the V8 stack format: `Name: message` followed by `    at fn (file:line:col)` lines. */
export function parseStackTrace(trace: string): ParsedStackTrace {
  const lines = trace.split("\n");
  const frames: StackFrame[] = [];
  const head: string[] = [];
  for (const raw of lines) {
    const text = raw.trim();
    if (!text) continue;
    if (!text.startsWith("at ")) {
      if (frames.length === 0) head.push(text);
      continue;
    }
    const named = frameWithName.exec(text);
    const bare = named ? null : frameBare.exec(text);
    const filePath = named?.[2] ?? bare?.[1];
    const line = named?.[3] ?? bare?.[2];
    const column = named?.[4] ?? bare?.[3];
    frames.push({
      raw: text,
      functionName: named?.[1],
      filePath,
      line: line ? Number(line) : undefined,
      column: column ? Number(column) : undefined,
      internal: Boolean(
        filePath && (filePath.includes("node_modules") || filePath.startsWith("node:")),
      ),
    });
  }
  const first = head.join("\n");
  const match = /^([A-Za-z_$][\w$.]*(?:Error|Exception)?):\s?([\s\S]*)$/.exec(first);
  return match
    ? { errorType: match[1], errorMessage: match[2] ?? "", frames }
    : { errorMessage: first, frames };
}

type StackContextValue = {
  trace: string;
  parsed: ParsedStackTrace;
  open: boolean;
  toggle: () => void;
  onFilePathClick?: (path: string, line?: number, column?: number) => void;
};

const StackContext = createContext<StackContextValue>({
  trace: "",
  parsed: { errorMessage: "", frames: [] },
  open: false,
  toggle: () => {},
});

export type StackTraceProps = Omit<ComponentProps<"div">, "children"> & {
  trace: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onFilePathClick?: (path: string, line?: number, column?: number) => void;
  children?: ComponentProps<"div">["children"];
};

export function StackTrace({
  trace,
  open,
  defaultOpen = false,
  onOpenChange,
  onFilePathClick,
  className,
  children,
  ...rest
}: StackTraceProps) {
  const [current, setOpen] = useControllable({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const parsed = useMemo(() => parseStackTrace(trace), [trace]);
  return (
    <StackContext.Provider
      value={{ trace, parsed, open: current, toggle: () => setOpen(!current), onFilePathClick }}
    >
      <Collapsible open={current} onOpenChange={setOpen} asChild>
        <div {...rest} className={cx("vdc-stack-trace vdc-solid-2", className)}>
          {children}
        </div>
      </Collapsible>
    </StackContext.Provider>
  );
}

/** The summary row. A pointer click toggles the frames; `StackTraceExpandButton` is the keyboard path. */
export function StackTraceHeader({ className, onClick, ...rest }: ComponentProps<"div">) {
  const { toggle } = useContext(StackContext);
  return (
    <div
      {...rest}
      className={cx("vdc-stack-trace-header", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !(event.target as HTMLElement).closest("button, a"))
          toggle();
      }}
    />
  );
}

export function StackTraceError({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-stack-trace-error", className)} />;
}

export function StackTraceErrorType({ className, children, ...rest }: ComponentProps<"span">) {
  const { parsed } = useContext(StackContext);
  return (
    <span {...rest} className={cx("vdc-stack-trace-type", className)}>
      {children ?? parsed.errorType ?? "Error"}
    </span>
  );
}

export function StackTraceErrorMessage({ className, children, ...rest }: ComponentProps<"span">) {
  const { parsed } = useContext(StackContext);
  return (
    <span {...rest} className={cx("vdc-stack-trace-message", className)}>
      {children ?? parsed.errorMessage}
    </span>
  );
}

export function StackTraceActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-stack-trace-actions", className)} />;
}

export type StackTraceCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export function StackTraceCopyButton({
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: StackTraceCopyButtonProps) {
  const { trace } = useContext(StackContext);
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : "Copy stack trace"}
      onClick={() => void copy(trace)}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}

export function StackTraceExpandButton({
  children,
  ...rest
}: Omit<ComponentProps<"button">, "onClick">) {
  const { open, toggle } = useContext(StackContext);
  return (
    <IconButton
      {...rest}
      size="sm"
      label={open ? "Collapse stack trace" : "Expand stack trace"}
      aria-expanded={open}
      onClick={toggle}
    >
      {children ?? (
        <ChevronDown aria-hidden="true" data-open={open} className="vdc-stack-trace-chevron" />
      )}
    </IconButton>
  );
}

export type StackTraceContentProps = ComponentProps<typeof CollapsibleContent> & {
  /** Maximum height in px-free rem-less units: a number is read as pixels at 1080p and scaled. Defaults to 400. */
  maxHeight?: number;
};

export function StackTraceContent({
  maxHeight = 400,
  className,
  style,
  ...rest
}: StackTraceContentProps) {
  return (
    <CollapsibleContent
      {...rest}
      className={cx("vdc-stack-trace-content", className)}
      style={{ maxHeight: `${maxHeight / 14}rem`, ...style }}
    />
  );
}

export function StackTraceFrames({
  showInternalFrames = true,
  className,
  ...rest
}: ComponentProps<"div"> & { showInternalFrames?: boolean }) {
  const { parsed, onFilePathClick } = useContext(StackContext);
  const frames = showInternalFrames ? parsed.frames : parsed.frames.filter((f) => !f.internal);
  return (
    <div {...rest} className={cx("vdc-stack-trace-frames", className)}>
      {frames.map((frame, index) => (
        <div
          key={index}
          className="vdc-stack-trace-frame"
          data-internal={frame.internal ? "" : undefined}
        >
          <span className="vdc-stack-trace-at">at</span>
          {frame.functionName ? (
            <span className="vdc-stack-trace-fn">{frame.functionName}</span>
          ) : null}
          {frame.filePath ? (
            <button
              type="button"
              className="vdc-stack-trace-path"
              disabled={!onFilePathClick}
              onClick={() => onFilePathClick?.(frame.filePath!, frame.line, frame.column)}
            >
              {frame.filePath}
              {frame.line !== undefined ? `:${frame.line}` : ""}
              {frame.column !== undefined ? `:${frame.column}` : ""}
            </button>
          ) : (
            <span>{frame.raw.replace(/^at\s+/, "")}</span>
          )}
        </div>
      ))}
    </div>
  );
}
