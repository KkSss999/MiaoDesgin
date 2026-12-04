import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import {
  Bot,
  ChevronDown,
  ExternalLink,
  MessageSquare,
  Search,
  Sparkles,
  SquareTerminal,
  Triangle,
} from "lucide-react";
import { cx } from "../../cx";
import { Button } from "../Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../overlay/DropdownMenu";

const providers = {
  chatgpt: {
    title: "Open in ChatGPT",
    icon: MessageSquare,
    href: (query: string) =>
      `https://chatgpt.com/?${new URLSearchParams({ hints: "search", prompt: query })}`,
  },
  claude: {
    title: "Open in Claude",
    icon: Sparkles,
    href: (query: string) => `https://claude.ai/new?${new URLSearchParams({ q: query })}`,
  },
  t3: {
    title: "Open in T3 Chat",
    icon: Bot,
    href: (query: string) => `https://t3.chat/new?${new URLSearchParams({ q: query })}`,
  },
  scira: {
    title: "Open in Scira",
    icon: Search,
    href: (query: string) => `https://scira.ai/?${new URLSearchParams({ q: query })}`,
  },
  v0: {
    title: "Open in v0",
    icon: Triangle,
    href: (query: string) => `https://v0.app?${new URLSearchParams({ q: query })}`,
  },
  cursor: {
    title: "Open in Cursor",
    icon: SquareTerminal,
    href: (query: string) =>
      `https://cursor.com/link/prompt?${new URLSearchParams({ text: query })}`,
  },
} as const;

export type OpenInProvider = keyof typeof providers;

const QueryContext = createContext<string | null>(null);

function useQuery() {
  const query = useContext(QueryContext);
  if (query === null) throw new Error("OpenIn parts must sit inside OpenIn");
  return query;
}

export type OpenInProps = ComponentProps<typeof DropdownMenu> & {
  /** The text sent to every platform. */
  query: string;
};

export function OpenIn({ query, ...rest }: OpenInProps) {
  return (
    <QueryContext.Provider value={query}>
      <DropdownMenu {...rest} />
    </QueryContext.Provider>
  );
}

export function OpenInContent({
  className,
  align = "start",
  ...rest
}: ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent {...rest} align={align} className={cx("vdc-open-in", className)} />;
}

export function OpenInTrigger({
  children,
  ...rest
}: { children?: ReactNode } & Omit<ComponentProps<typeof DropdownMenuTrigger>, "children">) {
  return (
    <DropdownMenuTrigger asChild {...rest}>
      {children ?? (
        <Button variant="secondary" size="sm" icon={<ChevronDown aria-hidden="true" />}>
          Open in chat
        </Button>
      )}
    </DropdownMenuTrigger>
  );
}

export const OpenInItem = DropdownMenuItem;
export const OpenInLabel = DropdownMenuLabel;
export const OpenInSeparator = DropdownMenuSeparator;

function ProviderItem({
  provider,
  className,
  ...rest
}: Omit<ComponentProps<typeof DropdownMenuItem>, "children"> & { provider: OpenInProvider }) {
  const query = useQuery();
  const { title, icon: Icon, href } = providers[provider];
  return (
    <DropdownMenuItem {...rest} asChild className={cx("vdc-open-in-item", className)}>
      <a href={href(query)} target="_blank" rel="noopener noreferrer">
        <Icon aria-hidden="true" />
        <span>{title}</span>
        <ExternalLink aria-hidden="true" className="vdc-open-in-external" />
      </a>
    </DropdownMenuItem>
  );
}

type ItemProps = Omit<ComponentProps<typeof DropdownMenuItem>, "children">;

export const OpenInChatGPT = (props: ItemProps) => <ProviderItem {...props} provider="chatgpt" />;
export const OpenInClaude = (props: ItemProps) => <ProviderItem {...props} provider="claude" />;
export const OpenInT3 = (props: ItemProps) => <ProviderItem {...props} provider="t3" />;
export const OpenInScira = (props: ItemProps) => <ProviderItem {...props} provider="scira" />;
export const OpenInv0 = (props: ItemProps) => <ProviderItem {...props} provider="v0" />;
export const OpenInCursor = (props: ItemProps) => <ProviderItem {...props} provider="cursor" />;
