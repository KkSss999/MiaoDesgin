import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentProps,
} from "react";
import { Check, Copy, Trash2 } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Spinner } from "../feedback/Spinner";
import { useCopy } from "./hooks";

export type AnsiColor =
  | "black"
  | "red"
  | "green"
  | "yellow"
  | "blue"
  | "magenta"
  | "cyan"
  | "white";

export type AnsiSpan = {
  text: string;
  color?: AnsiColor;
  bright?: boolean;
  bold?: boolean;
  dim?: boolean;
  italic?: boolean;
  underline?: boolean;
};

const colors: AnsiColor[] = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
// eslint-disable-next-line no-control-regex
const escape = /\u001b\[([0-9;]*)m/g;
// eslint-disable-next-line no-control-regex
const otherEscape = /\u001b\[[0-9;?]*[A-Za-ln-z]/g;

/**
 * Splits text with ANSI SGR codes into styled spans. Supports reset, bold, dim, italic,
 * underline and the 8 and 16 foreground colours. Other escape sequences are dropped.
 */
export function parseAnsi(input: string): AnsiSpan[] {
  const text = input.replace(otherEscape, "");
  const spans: AnsiSpan[] = [];
  let style: Omit<AnsiSpan, "text"> = {};
  let last = 0;
  for (const match of text.matchAll(escape)) {
    if (match.index > last) spans.push({ ...style, text: text.slice(last, match.index) });
    last = match.index + match[0].length;
    const codes = (match[1] ?? "").split(";").map((c) => (c === "" ? 0 : Number(c)));
    for (const code of codes) {
      if (code === 0) style = {};
      else if (code === 1) style = { ...style, bold: true };
      else if (code === 2) style = { ...style, dim: true };
      else if (code === 3) style = { ...style, italic: true };
      else if (code === 4) style = { ...style, underline: true };
      else if (code === 22) style = { ...style, bold: false, dim: false };
      else if (code === 23) style = { ...style, italic: false };
      else if (code === 24) style = { ...style, underline: false };
      else if (code >= 30 && code <= 37)
        style = { ...style, color: colors[code - 30], bright: false };
      else if (code >= 90 && code <= 97)
        style = { ...style, color: colors[code - 90], bright: true };
      else if (code === 39) style = { ...style, color: undefined, bright: false };
    }
  }
  if (last < text.length) spans.push({ ...style, text: text.slice(last) });
  return spans;
}

/** The text with every escape sequence removed. */
export function stripAnsi(input: string) {
  return input.replace(escape, "").replace(otherEscape, "");
}

type TerminalContextValue = {
  output: string;
  isStreaming: boolean;
  autoScroll: boolean;
  onClear?: () => void;
};

const TerminalContext = createContext<TerminalContextValue>({
  output: "",
  isStreaming: false,
  autoScroll: true,
});

export type TerminalProps = Omit<ComponentProps<"div">, "children"> & {
  output: string;
  isStreaming?: boolean;
  autoScroll?: boolean;
  onClear?: () => void;
  children?: ComponentProps<"div">["children"];
};

export function Terminal({
  output,
  isStreaming = false,
  autoScroll = true,
  onClear,
  className,
  children,
  ...rest
}: TerminalProps) {
  return (
    <TerminalContext.Provider value={{ output, isStreaming, autoScroll, onClear }}>
      <div {...rest} className={cx("vdc-terminal", className)}>
        {children ?? (
          <>
            <TerminalHeader>
              <TerminalTitle />
              <div className="vdc-terminal-spacer" />
              <TerminalStatus />
              <TerminalActions>
                <TerminalCopyButton />
                {onClear ? <TerminalClearButton /> : null}
              </TerminalActions>
            </TerminalHeader>
            <TerminalContent />
          </>
        )}
      </div>
    </TerminalContext.Provider>
  );
}

export function TerminalHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-terminal-header", className)} />;
}

export function TerminalTitle({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div {...rest} className={cx("vdc-terminal-title", className)}>
      {children ?? "Terminal"}
    </div>
  );
}

/** Shows a static spinner while the output is streaming. */
export function TerminalStatus({ className, children, ...rest }: ComponentProps<"div">) {
  const { isStreaming } = useContext(TerminalContext);
  if (!isStreaming && !children) return null;
  return (
    <div {...rest} className={cx("vdc-terminal-status", className)}>
      {children ?? <Spinner size="sm" />}
    </div>
  );
}

export function TerminalActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-terminal-actions", className)} />;
}

export type TerminalCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

/** Copies the output without its escape codes. */
export function TerminalCopyButton({
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: TerminalCopyButtonProps) {
  const { output } = useContext(TerminalContext);
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : "Copy output"}
      onClick={() => void copy(stripAnsi(output))}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}

export function TerminalClearButton({ children, ...rest }: ComponentProps<"button">) {
  const { onClear } = useContext(TerminalContext);
  if (!onClear) return null;
  return (
    <IconButton {...rest} size="sm" label="Clear output" onClick={onClear}>
      {children ?? <Trash2 aria-hidden="true" />}
    </IconButton>
  );
}

export function TerminalContent({ className, children, ...rest }: ComponentProps<"div">) {
  const { output, isStreaming, autoScroll } = useContext(TerminalContext);
  const ref = useRef<HTMLDivElement>(null);
  const spans = useMemo(() => parseAnsi(output), [output]);

  useEffect(() => {
    const node = ref.current;
    if (autoScroll && node) node.scrollTop = node.scrollHeight;
  }, [output, autoScroll]);

  return (
    <div
      role="log"
      tabIndex={0}
      aria-label="Terminal output"
      {...rest}
      ref={ref}
      className={cx("vdc-terminal-content", className)}
    >
      {children ?? (
        <pre>
          {spans.map((span, index) => (
            <Fragment key={index}>
              <span
                data-color={span.color}
                data-bright={span.bright ? "" : undefined}
                data-bold={span.bold ? "" : undefined}
                data-dim={span.dim ? "" : undefined}
                data-italic={span.italic ? "" : undefined}
                data-underline={span.underline ? "" : undefined}
              >
                {span.text}
              </span>
            </Fragment>
          ))}
          {isStreaming ? <span className="vdc-terminal-cursor" aria-hidden="true" /> : null}
        </pre>
      )}
    </div>
  );
}
