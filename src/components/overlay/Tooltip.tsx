import type { ComponentProps } from "react";
import { Tooltip as T } from "radix-ui";
import { cx } from "../../cx";

export const TooltipProvider = T.Provider;
export const TooltipTrigger = T.Trigger;

/** Each tooltip carries its own provider, so it works without one higher up. */
export function Tooltip(props: ComponentProps<typeof T.Root>) {
  return (
    <T.Provider>
      <T.Root {...props} />
    </T.Provider>
  );
}

export function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...rest
}: ComponentProps<typeof T.Content>) {
  return (
    <T.Portal>
      <T.Content
        {...rest}
        sideOffset={sideOffset}
        className={cx("vdc-tooltip vdc-solid-3", className)}
      >
        {children}
      </T.Content>
    </T.Portal>
  );
}
