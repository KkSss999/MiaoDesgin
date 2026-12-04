import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cx } from "../../cx";

export type BadgeProps = ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "destructive" | "outline";
  /** Render the child element (such as a link) with the badge styles. */
  asChild?: boolean;
};

export function Badge({ variant = "default", asChild, className, ...rest }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span";
  return <Comp {...rest} data-variant={variant} className={cx("vdc-badge", className)} />;
}
