import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ComponentType,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";
import { IconButton, type IconButtonProps } from "../Button";
import { Input } from "../Input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";

type WebPreviewContextValue = {
  url: string;
  setUrl: (url: string) => void;
};

const WebPreviewContext = createContext<WebPreviewContextValue>({ url: "", setUrl: () => {} });

export type WebPreviewProps = ComponentProps<"div"> & {
  defaultUrl?: string;
  onUrlChange?: (url: string) => void;
};

/** A browser-like frame: navigation bar, page body and an optional console. */
export function WebPreview({
  defaultUrl = "",
  onUrlChange,
  className,
  children,
  ...rest
}: WebPreviewProps) {
  const [url, setUrlState] = useState(defaultUrl);
  const setUrl = (next: string) => {
    setUrlState(next);
    onUrlChange?.(next);
  };
  return (
    <WebPreviewContext.Provider value={{ url, setUrl }}>
      <div {...rest} className={cx("vdc-web-preview vdc-solid-2", className)}>
        {children}
      </div>
    </WebPreviewContext.Provider>
  );
}

export function WebPreviewNavigation({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-web-preview-nav", className)} />;
}

export type WebPreviewNavigationButtonProps = Omit<IconButtonProps, "label" | "children"> & {
  children?: ReactNode;
  tooltip?: string;
  label?: string;
  icon?: ComponentType<{ "aria-hidden"?: boolean | "true" | "false" }>;
};

export function WebPreviewNavigationButton({
  tooltip,
  label,
  icon: Icon,
  children,
  size = "sm",
  ...rest
}: WebPreviewNavigationButtonProps) {
  const button = (
    <IconButton {...rest} size={size} label={label ?? tooltip ?? "Action"} title={undefined}>
      {Icon ? <Icon aria-hidden="true" /> : children}
    </IconButton>
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

/** The address field. Enter loads the typed address. */
export function WebPreviewUrl({
  onKeyDown,
  onChange,
  value,
  className,
  ...rest
}: ComponentProps<typeof Input>) {
  const { url, setUrl } = useContext(WebPreviewContext);
  const [draft, setDraft] = useState(url);
  useEffect(() => setDraft(url), [url]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.key === "Enter" && !event.defaultPrevented) setUrl(event.currentTarget.value);
  };

  return (
    <Input
      aria-label="Address"
      placeholder="Enter a URL"
      size="sm"
      {...rest}
      value={value ?? draft}
      onChange={(event) => {
        onChange?.(event);
        setDraft(event.target.value);
      }}
      onKeyDown={handleKeyDown}
      className={cx("vdc-web-preview-url", className)}
    />
  );
}

export type WebPreviewBodyProps = ComponentProps<"iframe"> & {
  /** Shown over the page, for example while it loads. */
  loading?: ReactNode;
};

/**
 * The page. It uses the context URL as `src` unless `srcDoc` is given. Scripts run in an opaque
 * origin by default: `sandbox` omits `allow-same-origin`.
 */
export function WebPreviewBody({
  loading,
  src,
  className,
  sandbox = "allow-scripts allow-forms allow-popups",
  title = "Preview",
  ...rest
}: WebPreviewBodyProps) {
  const { url } = useContext(WebPreviewContext);
  const address = src ?? url;
  return (
    <div className="vdc-web-preview-body">
      <iframe
        {...rest}
        title={title}
        sandbox={sandbox}
        src={rest.srcDoc ? undefined : address || undefined}
        className={cx("vdc-web-preview-frame", className)}
      />
      {loading}
    </div>
  );
}

export type WebPreviewLog = { level: "log" | "warn" | "error"; message: string; timestamp: Date };

export type WebPreviewConsoleProps = Omit<ComponentProps<typeof Collapsible>, "children"> & {
  logs?: WebPreviewLog[];
  children?: ReactNode;
};

export function WebPreviewConsole({
  logs = [],
  className,
  children,
  ...rest
}: WebPreviewConsoleProps) {
  return (
    <Collapsible {...rest} className={cx("vdc-web-preview-console", className)}>
      <CollapsibleTrigger className="vdc-web-preview-console-trigger">
        Console
        <span className="vdc-num vdc-web-preview-console-count">{logs.length}</span>
        <ChevronDown className="vdc-web-preview-console-chevron" aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsibleContent className="vdc-web-preview-console-content">
        {logs.length === 0 ? (
          <p className="vdc-web-preview-console-empty">No console output</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="vdc-web-preview-log" data-level={log.level}>
              <span className="vdc-num vdc-web-preview-log-time">
                {log.timestamp.toLocaleTimeString("en-GB")}
              </span>
              <span className="vdc-web-preview-log-level">{log.level}</span>
              <span>{log.message}</span>
            </div>
          ))
        )}
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
