import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../forms-b/Select";
import { useCopy } from "./hooks";

/** One highlighted run of text. `style` carries the `--shiki-light` and `--shiki-dark` variables. */
export type HighlightedToken = {
  content: string;
  style?: CSSProperties;
  italic?: boolean;
  bold?: boolean;
  underline?: boolean;
};
export type HighlightedLine = HighlightedToken[];

/** A Shiki language id such as `"tsx"`; unknown ids render as plain text. */
export type CodeLanguage = string;

const themes = { light: "github-light", dark: "github-dark" } as const;

/**
 * Highlights code with Shiki, loaded on first use. Both themes come back as CSS variables on each
 * token, so the page theme switches colours with no second pass. Unknown languages fall back to
 * plain text.
 */
export async function highlight(code: string, language: CodeLanguage): Promise<HighlightedLine[]> {
  const shiki = await import("shiki");
  const lang = language in shiki.bundledLanguages ? language : "text";
  const { tokens } = await shiki.codeToTokens(code, {
    lang: lang as never,
    themes,
    defaultColor: false,
  });
  return tokens.map((line) =>
    line.map((token) => {
      const style: Record<string, string> = {};
      for (const [key, value] of Object.entries(token.htmlStyle ?? {})) {
        if (key.startsWith("--")) style[key] = value;
      }
      const flags = token.fontStyle ?? 0;
      return {
        content: token.content,
        style: style as CSSProperties,
        italic: Boolean(flags & 1),
        bold: Boolean(flags & 2),
        underline: Boolean(flags & 4),
      };
    }),
  );
}

/** Plain lines shown before Shiki has loaded, and when it fails. */
function plain(code: string): HighlightedLine[] {
  return code.split("\n").map((line) => [{ content: line }]);
}

/** Highlights `code`; returns plain lines first, then the coloured ones. */
export function useHighlight(code: string, language: CodeLanguage) {
  const [state, setState] = useState<{ key: string; lines: HighlightedLine[] } | null>(null);
  const key = `${language}\u0000${code}`;
  useEffect(() => {
    let live = true;
    highlight(code, language)
      .then((lines) => {
        if (live) setState({ key, lines });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [code, language, key]);
  return useMemo(() => (state?.key === key ? state.lines : plain(code)), [state, key, code]);
}

const CodeBlockContext = createContext<{ code: string }>({ code: "" });

export type CodeBlockProps = ComponentProps<"div"> & {
  code: string;
  language: CodeLanguage;
  showLineNumbers?: boolean;
};

/** A code card. Put `CodeBlockHeader` in the children for a title row and actions. */
export function CodeBlock({
  code,
  language,
  showLineNumbers = false,
  className,
  children,
  ...rest
}: CodeBlockProps) {
  return (
    <CodeBlockContext.Provider value={{ code }}>
      <CodeBlockContainer {...rest} language={language} className={className}>
        {children}
        <CodeBlockContent code={code} language={language} showLineNumbers={showLineNumbers} />
      </CodeBlockContainer>
    </CodeBlockContext.Provider>
  );
}

export type CodeBlockContainerProps = ComponentProps<"div"> & { language?: CodeLanguage };

export function CodeBlockContainer({ language, className, ...rest }: CodeBlockContainerProps) {
  return (
    <div
      {...rest}
      data-language={language}
      className={cx("vdc-code-block vdc-solid-2", className)}
    />
  );
}

export function CodeBlockHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-code-block-header", className)} />;
}

export function CodeBlockTitle({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-code-block-title", className)} />;
}

export function CodeBlockFilename({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-code-block-filename", className)} />;
}

export function CodeBlockActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-code-block-actions", className)} />;
}

export type CodeBlockCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  /** How long the copied state shows, in ms. Defaults to 2000. */
  timeout?: number;
};

export function CodeBlockCopyButton({
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: CodeBlockCopyButtonProps) {
  const { code } = useContext(CodeBlockContext);
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : "Copy code"}
      onClick={() => void copy(code)}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}

export const CodeBlockLanguageSelector = Select;
export const CodeBlockLanguageSelectorValue = SelectValue;
export const CodeBlockLanguageSelectorItem = SelectItem;

export function CodeBlockLanguageSelectorTrigger({
  className,
  ...rest
}: ComponentProps<typeof SelectTrigger>) {
  return <SelectTrigger size="sm" {...rest} className={cx("vdc-code-block-language", className)} />;
}

export function CodeBlockLanguageSelectorContent({
  align = "end",
  ...rest
}: ComponentProps<typeof SelectContent>) {
  return <SelectContent align={align} {...rest} />;
}

export type CodeBlockContentProps = Omit<ComponentProps<"div">, "children"> & {
  code: string;
  language: CodeLanguage;
  showLineNumbers?: boolean;
};

/** The highlighted lines alone, for custom layouts. */
export function CodeBlockContent({
  code,
  language,
  showLineNumbers = false,
  className,
  ...rest
}: CodeBlockContentProps) {
  const lines = useHighlight(code, language);
  return (
    <div
      {...rest}
      data-line-numbers={showLineNumbers ? "" : undefined}
      className={cx("vdc-code-block-content", className)}
    >
      <pre className="vdc-code-pre" tabIndex={0}>
        <code>
          {lines.map((line, index) => (
            <span key={index} className="vdc-code-line">
              {renderLine(line)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function renderLine(line: HighlightedLine): ReactNode {
  if (line.length === 0 || (line.length === 1 && line[0]?.content === "")) return "\n";
  return (
    <>
      {line.map((token, index) => (
        <span
          key={index}
          className="vdc-code-token"
          style={token.style}
          data-italic={token.italic ? "" : undefined}
          data-bold={token.bold ? "" : undefined}
          data-underline={token.underline ? "" : undefined}
        >
          {token.content}
        </span>
      ))}
      {"\n"}
    </>
  );
}
