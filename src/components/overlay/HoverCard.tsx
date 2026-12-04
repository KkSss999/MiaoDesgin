import type { ComponentProps } from "react";
import { HoverCard as H } from "radix-ui";
import { cx } from "../../cx";

export const HoverCard = H.Root;
export const HoverCardTrigger = H.Trigger;

/** A preview card that opens on hover or keyboard focus of its trigger. */
export function HoverCardContent({
  className,
  align = "center",
  sideOffset = 6,
  ...rest
}: ComponentProps<typeof H.Content>) {
  return (
    <H.Portal>
      <H.Content
        {...rest}
        align={align}
        sideOffset={sideOffset}
        className={cx("vdc-hover-card vdc-solid-3", className)}
      />
    </H.Portal>
  );
}
