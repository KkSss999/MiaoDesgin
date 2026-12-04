import type { ComponentProps } from "react";
import { Collapsible as C } from "radix-ui";
import { cx } from "../../cx";

export function Collapsible({ className, ...rest }: ComponentProps<typeof C.Root>) {
  return <C.Root {...rest} className={cx("vdc-collapsible", className)} />;
}

export const CollapsibleTrigger = C.Trigger;

export function CollapsibleContent({ className, ...rest }: ComponentProps<typeof C.Content>) {
  return <C.Content {...rest} className={cx("vdc-collapsible-content", className)} />;
}
