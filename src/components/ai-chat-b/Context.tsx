import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { Button } from "../Button";
import { cx } from "../../cx";
import { Progress } from "../feedback/Progress";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../overlay/HoverCard";

export type ContextUsage = {
  inputTokens?: number;
  outputTokens?: number;
  reasoningTokens?: number;
  cachedInputTokens?: number;
};

/** USD per one million tokens. Pass it to get a cost line; there is no price lookup. */
export type ContextPricing = {
  input?: number;
  output?: number;
  reasoning?: number;
  cachedInput?: number;
};

type ContextValue = {
  maxTokens: number;
  usedTokens: number;
  usage?: ContextUsage;
  pricing?: ContextPricing;
};

const ContextCtx = createContext<ContextValue | null>(null);

function useContextValue() {
  const value = use(ContextCtx);
  if (!value) throw new Error("Context parts must be used inside <Context>.");
  return value;
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const percentFormat = new Intl.NumberFormat("en-US", {
  style: "percent",
  maximumFractionDigits: 1,
});
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function contextCost(usage: ContextUsage | undefined, pricing: ContextPricing | undefined) {
  if (!usage || !pricing) return undefined;
  const per = (tokens = 0, price = 0) => (tokens / 1_000_000) * price;
  return {
    input: per(usage.inputTokens, pricing.input),
    output: per(usage.outputTokens, pricing.output),
    reasoning: per(usage.reasoningTokens, pricing.reasoning ?? pricing.output),
    cachedInput: per(usage.cachedInputTokens, pricing.cachedInput ?? pricing.input),
    get total() {
      return this.input + this.output + this.reasoning + this.cachedInput;
    },
  };
}

export type ContextProps = ComponentProps<typeof HoverCard> & ContextValue;

/** Token usage against a context window. Everything is computed from the numbers you pass. */
export function Context({ maxTokens, usedTokens, usage, pricing, ...rest }: ContextProps) {
  return (
    <ContextCtx value={{ maxTokens, usedTokens, usage, pricing }}>
      <HoverCard openDelay={0} closeDelay={0} {...rest} />
    </ContextCtx>
  );
}

function Ring({ fraction }: { fraction: number }) {
  const radius = 8;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg className="vdc-context-ring" viewBox="0 0 20 20" aria-hidden="true">
      <circle className="vdc-context-ring-track" cx="10" cy="10" r={radius} />
      <circle
        className="vdc-context-ring-value"
        cx="10"
        cy="10"
        r={radius}
        strokeDasharray={`${circumference * fraction} ${circumference}`}
        transform="rotate(-90 10 10)"
      />
    </svg>
  );
}

export function ContextTrigger({ children, className, ...rest }: ComponentProps<typeof Button>) {
  const { maxTokens, usedTokens } = useContextValue();
  const fraction = maxTokens > 0 ? Math.min(1, usedTokens / maxTokens) : 0;
  return (
    <HoverCardTrigger asChild>
      <Button
        variant="ghost"
        size="sm"
        aria-label={`Context used: ${percentFormat.format(fraction)}`}
        {...rest}
        className={cx("vdc-context-trigger", className)}
      >
        {children ?? (
          <>
            <span className="vdc-context-percent">{percentFormat.format(fraction)}</span>
            <Ring fraction={fraction} />
          </>
        )}
      </Button>
    </HoverCardTrigger>
  );
}

export function ContextContent({ className, ...rest }: ComponentProps<typeof HoverCardContent>) {
  return (
    <HoverCardContent align="end" {...rest} className={cx("vdc-context-content", className)} />
  );
}

export function ContextContentHeader({ className, children, ...rest }: ComponentProps<"div">) {
  const { maxTokens, usedTokens } = useContextValue();
  const fraction = maxTokens > 0 ? Math.min(1, usedTokens / maxTokens) : 0;
  return (
    <div {...rest} className={cx("vdc-context-header", className)}>
      {children ?? (
        <>
          <div className="vdc-context-header-row">
            <span>{percentFormat.format(fraction)}</span>
            <span className="vdc-context-numbers">
              {compact.format(usedTokens)} / {compact.format(maxTokens)}
            </span>
          </div>
          <Progress value={fraction * 100} aria-label="Context window used" />
        </>
      )}
    </div>
  );
}

export function ContextContentBody({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-context-body", className)} />;
}

export function ContextContentFooter({ className, children, ...rest }: ComponentProps<"div">) {
  const { usage, pricing } = useContextValue();
  const cost = contextCost(usage, pricing);
  return (
    <div {...rest} className={cx("vdc-context-footer", className)}>
      {children ?? (
        <>
          <span>Total cost</span>
          <span className="vdc-context-numbers">{usd.format(cost?.total ?? 0)}</span>
        </>
      )}
    </div>
  );
}

type UsageRowProps = ComponentProps<"div"> & { children?: ReactNode };

function UsageRow({
  label,
  tokens,
  cost,
  className,
  children,
  ...rest
}: UsageRowProps & { label: string; tokens?: number; cost?: number }) {
  if (children) {
    return (
      <div {...rest} className={cx("vdc-context-row", className)}>
        {children}
      </div>
    );
  }
  if (!tokens) return null;
  return (
    <div {...rest} className={cx("vdc-context-row", className)}>
      <span>{label}</span>
      <span className="vdc-context-numbers">
        {compact.format(tokens)}
        {cost !== undefined && cost > 0 ? ` · ${usd.format(cost)}` : null}
      </span>
    </div>
  );
}

export function ContextInputUsage(props: UsageRowProps) {
  const { usage, pricing } = useContextValue();
  return (
    <UsageRow
      label="Input"
      tokens={usage?.inputTokens}
      cost={contextCost(usage, pricing)?.input}
      {...props}
    />
  );
}

export function ContextOutputUsage(props: UsageRowProps) {
  const { usage, pricing } = useContextValue();
  return (
    <UsageRow
      label="Output"
      tokens={usage?.outputTokens}
      cost={contextCost(usage, pricing)?.output}
      {...props}
    />
  );
}

export function ContextReasoningUsage(props: UsageRowProps) {
  const { usage, pricing } = useContextValue();
  return (
    <UsageRow
      label="Reasoning"
      tokens={usage?.reasoningTokens}
      cost={contextCost(usage, pricing)?.reasoning}
      {...props}
    />
  );
}

export function ContextCacheUsage(props: UsageRowProps) {
  const { usage, pricing } = useContextValue();
  return (
    <UsageRow
      label="Cache"
      tokens={usage?.cachedInputTokens}
      cost={contextCost(usage, pricing)?.cachedInput}
      {...props}
    />
  );
}
