import { createContext, use, useState, type ComponentProps, type ComponentType } from "react";
import { Brain, ChevronDown, Dot } from "lucide-react";
import { cx } from "../../cx";
import { Badge } from "../feedback/Badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

const ChainContext = createContext<{ isOpen: boolean } | null>(null);

function useChain() {
  const value = use(ChainContext);
  if (!value) throw new Error("ChainOfThought parts must be used inside <ChainOfThought>.");
  return value;
}

export type ChainOfThoughtProps = ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ChainOfThought({
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
  ...rest
}: ChainOfThoughtProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  return (
    <ChainContext value={{ isOpen }}>
      <Collapsible
        open={isOpen}
        onOpenChange={(next) => {
          setInner(next);
          onOpenChange?.(next);
        }}
        asChild
      >
        <div {...rest} className={cx("vdc-cot", className)}>
          {children}
        </div>
      </Collapsible>
    </ChainContext>
  );
}

export function ChainOfThoughtHeader({
  className,
  children,
  ...rest
}: ComponentProps<typeof CollapsibleTrigger>) {
  const { isOpen } = useChain();
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-cot-header", className)}>
      <Brain aria-hidden="true" />
      <span className="vdc-cot-header-text">{children ?? "Chain of Thought"}</span>
      <ChevronDown
        className="vdc-ai-chevron"
        data-state={isOpen ? "open" : "closed"}
        aria-hidden="true"
      />
    </CollapsibleTrigger>
  );
}

export type ChainOfThoughtStepProps = Omit<ComponentProps<"div">, "children"> & {
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  label: string;
  description?: string;
  status?: "complete" | "active" | "pending";
  children?: ComponentProps<"div">["children"];
};

export function ChainOfThoughtStep({
  icon: Icon = Dot,
  label,
  description,
  status = "complete",
  className,
  children,
  ...rest
}: ChainOfThoughtStepProps) {
  return (
    <div {...rest} data-status={status} className={cx("vdc-cot-step", className)}>
      <span className="vdc-cot-step-rail">
        <span className="vdc-cot-step-icon">
          <Icon aria-hidden="true" />
        </span>
      </span>
      <div className="vdc-cot-step-body">
        <div className="vdc-cot-step-label">{label}</div>
        {description ? <div className="vdc-cot-step-description">{description}</div> : null}
        {children}
      </div>
    </div>
  );
}

export function ChainOfThoughtSearchResults({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-cot-results", className)} />;
}

export function ChainOfThoughtSearchResult({ className, ...rest }: ComponentProps<typeof Badge>) {
  return <Badge variant="secondary" {...rest} className={cx("vdc-cot-result", className)} />;
}

export function ChainOfThoughtContent({
  className,
  ...rest
}: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-cot-content", className)} />;
}

export type ChainOfThoughtImageProps = ComponentProps<"div"> & { caption?: string };

export function ChainOfThoughtImage({
  caption,
  className,
  children,
  ...rest
}: ChainOfThoughtImageProps) {
  return (
    <div {...rest} className={cx("vdc-cot-image", className)}>
      <div className="vdc-cot-image-frame vdc-sunken">{children}</div>
      {caption ? <p className="vdc-cot-image-caption">{caption}</p> : null}
    </div>
  );
}
