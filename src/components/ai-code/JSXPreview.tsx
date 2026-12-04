import {
  createContext,
  createElement,
  Fragment,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ComponentProps,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "../../cx";

/*
 * JSX Preview without `react-jsx-parser`. The source is parsed by a small tokenizer into a tree and
 * rendered with createElement. Nothing is evaluated: there is no `eval`, no `new Function`, and no
 * JavaScript expressions. What it accepts:
 *
 *  - HTML tags from an allow list, fragments (`<>`), and the PascalCase names given in `components`
 *  - attributes as `a="text"`, `a='text'`, `a={"text"}`, `a={42}`, `a={true}`, `a={null}` or
 *    `a={name}` / `a={user.name}`, where the name is looked up in `bindings`
 *  - children as text, nested elements and `{name}` / `{user.name}` lookups in `bindings`
 *  - `style="color: red"` strings, and `style={name}` objects from `bindings`
 *  - function bindings as event handlers: `onClick={handle}`
 *
 * Event handler attributes written as strings, `dangerouslySetInnerHTML`, `javascript:` URLs,
 * script, style, iframe and similar tags are dropped. Anything else is a parse error.
 */

type Node =
  | { kind: "text"; value: string }
  | { kind: "expr"; path: string }
  | { kind: "element"; tag: string; props: Record<string, AttrValue>; children: Node[] };

type AttrValue = string | number | boolean | null | { path: string };

const voidTags = new Set(["br", "hr", "img", "input"]);

const allowedTags = new Set([
  "a",
  "article",
  "aside",
  "b",
  "blockquote",
  "br",
  "button",
  "caption",
  "code",
  "dd",
  "div",
  "dl",
  "dt",
  "em",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hr",
  "i",
  "img",
  "input",
  "label",
  "li",
  "main",
  "nav",
  "ol",
  "option",
  "p",
  "pre",
  "section",
  "select",
  "small",
  "span",
  "strong",
  "sub",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
]);

const attrAliases: Record<string, string> = {
  class: "className",
  for: "htmlFor",
  colspan: "colSpan",
  rowspan: "rowSpan",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
};

const allowedAttrs = new Set([
  "className",
  "id",
  "style",
  "href",
  "src",
  "alt",
  "title",
  "type",
  "value",
  "placeholder",
  "disabled",
  "checked",
  "role",
  "name",
  "htmlFor",
  "target",
  "rel",
  "colSpan",
  "rowSpan",
  "width",
  "height",
  "tabIndex",
  "readOnly",
  "maxLength",
  "rows",
  "cols",
  "selected",
  "required",
  "open",
]);

export class JSXParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "JSXParseError";
  }
}

const entities: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": "\u00a0",
};

function decode(text: string) {
  return text.replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (m) => entities[m] ?? m);
}

/** Closes what a half-written stream leaves open: a cut tag, an open quote, unclosed elements. */
export function completeJsx(source: string): string {
  let text = source;
  // Drop a trailing, unfinished tag such as `<div cla` or `<di`.
  const lastOpen = text.lastIndexOf("<");
  if (lastOpen > text.lastIndexOf(">")) text = text.slice(0, lastOpen);
  // Drop an unfinished `{expression`.
  const lastBrace = text.lastIndexOf("{");
  if (lastBrace > text.lastIndexOf("}")) text = text.slice(0, lastBrace);
  const stack: string[] = [];
  const tag = /<(\/?)([A-Za-z][\w.]*|)((?:"[^"]*"|'[^']*'|\{[^}]*\}|[^>"'{])*?)(\/?)>/g;
  for (const match of text.matchAll(tag)) {
    const [, closing, name = "", , selfClosing] = match;
    if (selfClosing || voidTags.has(name.toLowerCase())) continue;
    if (closing) stack.pop();
    else stack.push(name);
  }
  return (
    text +
    stack
      .reverse()
      .map((name) => `</${name}>`)
      .join("")
  );
}

class Parser {
  private index = 0;
  constructor(private readonly source: string) {}

  parse(): Node[] {
    const nodes = this.children(null);
    if (this.index < this.source.length) throw this.error("Unexpected content");
    return nodes;
  }

  private error(message: string) {
    return new JSXParseError(`${message} at position ${this.index}`);
  }

  private children(closeTag: string | null): Node[] {
    const nodes: Node[] = [];
    const s = this.source;
    while (this.index < s.length) {
      const ch = s[this.index];
      if (ch === "<") {
        if (s[this.index + 1] === "/") {
          const end = s.indexOf(">", this.index);
          if (end < 0) throw this.error("Unterminated closing tag");
          const name = s.slice(this.index + 2, end).trim();
          if (closeTag === null || name !== closeTag) {
            throw this.error(`Unexpected closing tag </${name}>`);
          }
          this.index = end + 1;
          return nodes;
        }
        nodes.push(this.element());
      } else if (ch === "{") {
        const end = s.indexOf("}", this.index);
        if (end < 0) throw this.error("Unterminated expression");
        const path = s.slice(this.index + 1, end).trim();
        if (!/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(path)) {
          throw this.error(`Only plain names are allowed in {…}, got "${path}"`);
        }
        nodes.push({ kind: "expr", path });
        this.index = end + 1;
      } else {
        let end = this.index;
        while (end < s.length && s[end] !== "<" && s[end] !== "{") end++;
        nodes.push({ kind: "text", value: decode(s.slice(this.index, end)) });
        this.index = end;
      }
    }
    if (closeTag !== null) throw this.error(`Missing closing tag </${closeTag}>`);
    return nodes;
  }

  private element(): Node {
    const s = this.source;
    this.index++; // <
    const nameMatch = /^[A-Za-z][\w.]*|^/.exec(s.slice(this.index));
    const tag = nameMatch?.[0] ?? "";
    this.index += tag.length;
    const props: Record<string, AttrValue> = {};
    for (;;) {
      this.skipSpace();
      const ch = s[this.index];
      if (ch === undefined) throw this.error("Unterminated tag");
      if (ch === "/") {
        if (s[this.index + 1] !== ">") throw this.error("Expected >");
        this.index += 2;
        return { kind: "element", tag, props, children: [] };
      }
      if (ch === ">") {
        this.index++;
        if (voidTags.has(tag.toLowerCase())) return { kind: "element", tag, props, children: [] };
        return { kind: "element", tag, props, children: this.children(tag) };
      }
      const name = /^[A-Za-z_][\w:-]*/.exec(s.slice(this.index))?.[0];
      if (!name) throw this.error(`Unexpected "${ch}" in tag`);
      this.index += name.length;
      this.skipSpace();
      if (s[this.index] !== "=") {
        props[name] = true;
        continue;
      }
      this.index++;
      this.skipSpace();
      props[name] = this.attrValue();
    }
  }

  private skipSpace() {
    while (/\s/.test(this.source[this.index] ?? "")) this.index++;
  }

  private attrValue(): AttrValue {
    const s = this.source;
    const ch = s[this.index];
    if (ch === '"' || ch === "'") {
      const end = s.indexOf(ch, this.index + 1);
      if (end < 0) throw this.error("Unterminated attribute string");
      const value = decode(s.slice(this.index + 1, end));
      this.index = end + 1;
      return value;
    }
    if (ch === "{") {
      const end = s.indexOf("}", this.index);
      if (end < 0) throw this.error("Unterminated attribute expression");
      const raw = s.slice(this.index + 1, end).trim();
      this.index = end + 1;
      if (raw === "true") return true;
      if (raw === "false") return false;
      if (raw === "null") return null;
      if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
      const quoted = /^"([^"]*)"$|^'([^']*)'$/.exec(raw);
      if (quoted) return quoted[1] ?? quoted[2] ?? "";
      if (/^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$/.test(raw)) return { path: raw };
      throw this.error(`Unsupported attribute expression "${raw}"`);
    }
    throw this.error("Expected a quoted or {braced} attribute value");
  }
}

export function parseJsx(source: string): Node[] {
  return new Parser(source).parse();
}

function lookup(bindings: Record<string, unknown>, path: string): unknown {
  let value: unknown = bindings;
  for (const key of path.split(".")) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") return undefined;
    if (value === null || typeof value !== "object" || !Object.hasOwn(value, key)) return undefined;
    value = (value as Record<string, unknown>)[key];
  }
  return value;
}

function parseStyle(text: string): CSSProperties {
  const style: Record<string, string> = {};
  for (const declaration of text.split(";")) {
    const at = declaration.indexOf(":");
    if (at < 0) continue;
    const name = declaration.slice(0, at).trim();
    const value = declaration.slice(at + 1).trim();
    if (!name || /url\(|expression\(/i.test(value)) continue;
    const key = name.startsWith("--")
      ? name
      : name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
    style[key] = value;
  }
  return style as CSSProperties;
}

function safeUrl(value: unknown) {
  return typeof value === "string" && !/^\s*(javascript|vbscript|data):/i.test(value);
}

type RenderContext = {
  components: Record<string, ComponentType<never>>;
  bindings: Record<string, unknown>;
};

function renderNodes(nodes: Node[], context: RenderContext): ReactNode[] {
  return nodes.map((node, index) => {
    if (node.kind === "text") return node.value;
    if (node.kind === "expr") {
      const value = lookup(context.bindings, node.path);
      return typeof value === "string" || typeof value === "number" ? (
        <Fragment key={index}>{value}</Fragment>
      ) : null;
    }
    return renderElement(node, index, context);
  });
}

function renderElement(
  node: Extract<Node, { kind: "element" }>,
  key: number,
  context: RenderContext,
): ReactNode {
  const { tag } = node;
  const custom =
    tag === ""
      ? undefined
      : Object.hasOwn(context.components, tag)
        ? context.components[tag]
        : undefined;
  if (tag !== "" && !custom && !allowedTags.has(tag)) {
    throw new JSXParseError(`Unknown or disallowed element <${tag}>`);
  }
  const props: Record<string, unknown> = { key };
  for (const [rawName, raw] of Object.entries(node.props)) {
    const resolved =
      raw !== null && typeof raw === "object" ? lookup(context.bindings, raw.path) : raw;
    const name = attrAliases[rawName.toLowerCase()] ?? rawName;
    if (/^on[A-Z]/.test(name)) {
      if (typeof resolved === "function") props[name] = resolved;
      continue;
    }
    if (custom) {
      props[name] =
        name === "style" && typeof resolved === "string" ? parseStyle(resolved) : resolved;
      continue;
    }
    const isData = /^(data|aria)-[\w-]+$/.test(rawName);
    if (!isData && !allowedAttrs.has(name)) continue;
    if (name === "style") {
      if (typeof resolved === "string") props.style = parseStyle(resolved);
      else if (resolved && typeof resolved === "object") props.style = resolved;
    } else if ((name === "href" || name === "src") && !safeUrl(resolved)) {
      continue;
    } else if (name === "value" && tag !== "option") {
      props.defaultValue = resolved;
    } else if (name === "checked") {
      props.defaultChecked = Boolean(resolved);
    } else {
      props[name] = resolved;
    }
  }
  if (tag === "a" && props.target === "_blank") props.rel = "noreferrer noopener";
  const children = renderNodes(node.children, context);
  const type: string | ComponentType<never> | typeof Fragment =
    tag === "" ? Fragment : (custom ?? tag);
  return createElement(type as never, props, ...(children.length ? children : []));
}

type JSXPreviewContextValue = {
  jsx: string;
  isStreaming: boolean;
  components: Record<string, ComponentType<never>>;
  bindings: Record<string, unknown>;
  error: Error | null;
  tree: Node[] | null;
};

const JSXPreviewContext = createContext<JSXPreviewContextValue>({
  jsx: "",
  isStreaming: false,
  components: {},
  bindings: {},
  error: null,
  tree: null,
});

export type JSXPreviewProps = Omit<ComponentProps<"div">, "children"> & {
  jsx: string;
  /** Closes unfinished tags so a partial stream still renders. */
  isStreaming?: boolean;
  /** Components available by name, such as `{ Button, Card }`. */
  components?: Record<string, ComponentType<never>>;
  /** Names and functions the markup can read as `{name}` and use as `onClick={name}`. */
  bindings?: Record<string, unknown>;
  onError?: (error: Error) => void;
  children?: ReactNode;
};

const noComponents: Record<string, ComponentType<never>> = {};
const noBindings: Record<string, unknown> = {};

export function JSXPreview({
  jsx,
  isStreaming = false,
  components = noComponents,
  bindings = noBindings,
  onError,
  className,
  children,
  ...rest
}: JSXPreviewProps) {
  const { tree, error } = useMemo(() => {
    try {
      const source = isStreaming ? completeJsx(jsx) : jsx;
      const parsed = parseJsx(source);
      // Rendering validates tag names, so run it once here to surface errors as state.
      renderNodes(parsed, { components, bindings });
      return { tree: parsed, error: null as Error | null };
    } catch (caught) {
      return {
        tree: null,
        error: caught instanceof Error ? caught : new Error("Could not render the markup"),
      };
    }
  }, [jsx, isStreaming, components, bindings]);

  const report = useRef(onError);
  report.current = onError;
  useEffect(() => {
    if (error) report.current?.(error);
  }, [error]);

  return (
    <JSXPreviewContext.Provider value={{ jsx, isStreaming, components, bindings, error, tree }}>
      <div {...rest} className={cx("vdc-jsx-preview", className)}>
        {children}
      </div>
    </JSXPreviewContext.Provider>
  );
}

export function JSXPreviewContent({ className, ...rest }: ComponentProps<"div">) {
  const { tree, components, bindings, error } = useContext(JSXPreviewContext);
  return (
    <div {...rest} className={cx("vdc-jsx-preview-content", className)}>
      {tree && !error ? renderNodes(tree, { components, bindings }) : null}
    </div>
  );
}

export type JSXPreviewErrorProps = Omit<ComponentProps<"div">, "children"> & {
  children?: ReactNode | ((error: Error) => ReactNode);
};

export function JSXPreviewError({ className, children, ...rest }: JSXPreviewErrorProps) {
  const { error } = useContext(JSXPreviewContext);
  if (!error) return null;
  return (
    <div role="alert" {...rest} className={cx("vdc-jsx-preview-error", className)}>
      {typeof children === "function" ? children(error) : (children ?? error.message)}
    </div>
  );
}
