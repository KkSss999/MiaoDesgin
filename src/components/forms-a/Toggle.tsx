import type { ComponentProps } from "react";
import { Toggle as TogglePrimitive } from "radix-ui";
import { cx } from "../../cx";
import type { ControlSize } from "../Button";

export type ToggleVariant = "default" | "outline";

export type ToggleProps = ComponentProps<typeof TogglePrimitive.Root> & {
  variant?: ToggleVariant;
  size?: ControlSize;
};

/** A two-state key. Pressed, it sinks into the surface. Icon-only toggles need `aria-label`. */
export function Toggle({ variant = "default", size = "md", className, ...rest }: ToggleProps) {
  return (
    <TogglePrimitive.Root
      {...rest}
      className={cx("vdc-toggle", className)}
      data-variant={variant}
      data-size={size}
    />
  );
}
