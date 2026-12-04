import type { ComponentProps } from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cx } from "../../cx";

export type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

/** Names a control. Clicking the label focuses or toggles the control it points at. */
export function Label({ className, ...rest }: LabelProps) {
  return <LabelPrimitive.Root className={cx("vdc-form-label", className)} {...rest} />;
}
