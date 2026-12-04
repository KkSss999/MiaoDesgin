import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Brain, ChevronDown } from "lucide-react";
import { Streamdown } from "streamdown";
import { cx } from "../../cx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

type ReasoningContextValue = {
  isStreaming: boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  duration: number | undefined;
};

const ReasoningContext = createContext<ReasoningContextValue | null>(null);

export function useReasoning() {
  const value = use(ReasoningContext);
  if (!value) throw new Error("Reasoning parts must be used inside <Reasoning>.");
  return value;
}

export type ReasoningProps = Omit<ComponentProps<typeof Collapsible>, "onOpenChange"> & {
  /** True while the model is still thinking. Closes the panel when it turns false. */
  isStreaming?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Seconds spent thinking. Measured from `isStreaming` when left out. */
  duration?: number;
};

/** A collapsible panel for the model's reasoning. Open while streaming, closes when it ends. */
export function Reasoning({
  isStreaming = false,
  open,
  defaultOpen = true,
  onOpenChange,
  duration: durationProp,
  className,
  children,
  ...rest
}: ReasoningProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [measured, setMeasured] = useState<number | undefined>(undefined);
  const startedAt = useRef<number | null>(null);
  const wasStreaming = useRef(isStreaming);
  const isOpen = open ?? innerOpen;

  const setIsOpen = (next: boolean) => {
    setInnerOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (isStreaming && startedAt.current == null) startedAt.current = Date.now();
    if (wasStreaming.current && !isStreaming) {
      if (startedAt.current != null) {
        setMeasured(Math.max(1, Math.ceil((Date.now() - startedAt.current) / 1000)));
      }
      startedAt.current = null;
      setInnerOpen(false);
      onOpenChange?.(false);
    }
    wasStreaming.current = isStreaming;
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- reacts to the streaming edge only
  }, [isStreaming]);

  return (
    <ReasoningContext
      value={{ isStreaming, isOpen, setIsOpen, duration: durationProp ?? measured }}
    >
      <Collapsible
        {...rest}
        open={isOpen}
        onOpenChange={setIsOpen}
        className={cx("vdc-reasoning", className)}
      >
        {children}
      </Collapsible>
    </ReasoningContext>
  );
}

function defaultThinkingMessage(isStreaming: boolean, duration?: number): ReactNode {
  if (isStreaming || duration === 0) return <span className="vdc-shimmer">Thinking…</span>;
  if (duration === undefined) return <span>Thought for a few seconds</span>;
  return <span>Thought for {duration} seconds</span>;
}

export type ReasoningTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
  getThinkingMessage?: (isStreaming: boolean, duration?: number) => ReactNode;
};

export function ReasoningTrigger({
  getThinkingMessage = defaultThinkingMessage,
  className,
  children,
  ...rest
}: ReasoningTriggerProps) {
  const { isStreaming, isOpen, duration } = useReasoning();
  return (
    <CollapsibleTrigger {...rest} className={cx("vdc-reasoning-trigger", className)}>
      {children ?? (
        <>
          <Brain aria-hidden="true" />
          {getThinkingMessage(isStreaming, duration)}
          <ChevronDown
            className="vdc-ai-chevron"
            data-state={isOpen ? "open" : "closed"}
            aria-hidden="true"
          />
        </>
      )}
    </CollapsibleTrigger>
  );
}

export type ReasoningContentProps = Omit<ComponentProps<typeof CollapsibleContent>, "children"> & {
  /** The reasoning text, rendered as markdown. */
  children: string;
};

export function ReasoningContent({ className, children, ...rest }: ReasoningContentProps) {
  return (
    <CollapsibleContent {...rest} className={cx("vdc-reasoning-content", className)}>
      <Streamdown>{children}</Streamdown>
    </CollapsibleContent>
  );
}
