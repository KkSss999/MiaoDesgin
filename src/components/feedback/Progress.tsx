import type { ComponentProps } from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import { cx } from "../../cx";

export type ProgressProps = ComponentProps<typeof ProgressPrimitive.Root>;

/** A sunken track with an orange fill. Pass `value` from 0 to `max` (default 100). */
export function Progress({ value, max = 100, className, ...rest }: ProgressProps) {
  const percent = value == null ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <ProgressPrimitive.Root
      value={value}
      max={max}
      {...rest}
      className={cx("vdc-progress vdc-sunken", className)}
    >
      <ProgressPrimitive.Indicator className="vdc-progress-fill" style={{ width: `${percent}%` }} />
    </ProgressPrimitive.Root>
  );
}
