import type { ComponentProps } from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cx } from "../../cx";

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

/** One choice out of a few. Tab enters the group, arrow keys move and select. */
export function RadioGroup({ className, ...rest }: RadioGroupProps) {
  return <RadioGroupPrimitive.Root {...rest} className={cx("vdc-radio-group", className)} />;
}

export type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>;

export function RadioGroupItem({ className, ...rest }: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item {...rest} className={cx("vdc-radio-group-item", className)}>
      <RadioGroupPrimitive.Indicator className="vdc-radio-group-indicator" />
    </RadioGroupPrimitive.Item>
  );
}
