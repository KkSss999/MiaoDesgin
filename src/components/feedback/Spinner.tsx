import type { ComponentProps } from "react";
import { cx } from "../../cx";

export type SpinnerProps = ComponentProps<"span"> & { size?: "sm" | "md" | "lg" };

/** A static ring until motion is designed. It still announces "Loading" to screen readers. */
export function Spinner({ size = "md", className, ...rest }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      {...rest}
      data-size={size}
      className={cx("vdc-spinner", className)}
    />
  );
}
