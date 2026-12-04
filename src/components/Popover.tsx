import type { ComponentProps } from "react";
import { Popover as P } from "radix-ui";
import { cx } from "../cx";

export const Popover = P.Root;
export const PopoverTrigger = P.Trigger;
export const PopoverAnchor = P.Anchor;
export const PopoverClose = P.Close;

export type PopoverContentProps = ComponentProps<typeof P.Content>;

/** A floating surface at solid level 3. Menus, selects and pickers build on it. */
export function PopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  ...rest
}: PopoverContentProps) {
  return (
    <P.Portal>
      <P.Content
        {...rest}
        align={align}
        sideOffset={sideOffset}
        className={cx("vdc-popover vdc-solid-3", className)}
      />
    </P.Portal>
  );
}
