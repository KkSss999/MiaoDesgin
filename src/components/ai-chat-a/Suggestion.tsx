import type { ComponentProps } from "react";
import { cx } from "../../cx";
import { Button } from "../Button";
import { ScrollArea } from "../nav/ScrollArea";

export type SuggestionsProps = ComponentProps<typeof ScrollArea>;

/** A single row of suggestions that scrolls sideways when it does not fit. */
export function Suggestions({ className, children, ...rest }: SuggestionsProps) {
  return (
    <ScrollArea orientation="horizontal" {...rest} className={cx("vdc-suggestions", className)}>
      <div className="vdc-suggestions-row">{children}</div>
    </ScrollArea>
  );
}

export type SuggestionProps = Omit<ComponentProps<typeof Button>, "onClick" | "children"> & {
  /** The text shown, and the value passed to `onClick`. */
  suggestion: string;
  onClick?: (suggestion: string) => void;
  children?: React.ReactNode;
};

export function Suggestion({
  suggestion,
  onClick,
  variant = "secondary",
  size = "sm",
  className,
  children,
  ...rest
}: SuggestionProps) {
  return (
    <Button
      {...rest}
      variant={variant}
      size={size}
      className={cx("vdc-suggestion", className)}
      onClick={() => onClick?.(suggestion)}
    >
      {children ?? suggestion}
    </Button>
  );
}
