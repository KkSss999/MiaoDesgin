import type { ComponentProps } from "react";
import { Bookmark } from "lucide-react";
import { cx } from "../../cx";
import { Button } from "../Button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";

/** A marker in a conversation that you can restore to. Draws a rule on both sides. */
export function Checkpoint({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div {...rest} role="separator" className={cx("vdc-checkpoint", className)}>
      {children}
      <span className="vdc-checkpoint-rule" aria-hidden="true" />
    </div>
  );
}

export function CheckpointIcon({ children, ...rest }: ComponentProps<typeof Bookmark>) {
  return children ?? <Bookmark aria-hidden="true" {...rest} className="vdc-checkpoint-icon" />;
}

export type CheckpointTriggerProps = ComponentProps<typeof Button> & {
  /** Shown in a tooltip on hover and focus. */
  tooltip?: string;
};

export function CheckpointTrigger({
  tooltip,
  variant = "ghost",
  size = "sm",
  children,
  ...rest
}: CheckpointTriggerProps) {
  const button = (
    <Button variant={variant} size={size} {...rest}>
      {children}
    </Button>
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
