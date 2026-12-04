import type { ComponentProps } from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { Check, Minus } from "lucide-react";
import { cx } from "../../cx";

export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;

/** A sunken box that fills orange with a mark when checked. Pair it with a Label. */
export function Checkbox({ className, ...rest }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root {...rest} className={cx("vdc-checkbox", className)}>
      <CheckboxPrimitive.Indicator className="vdc-checkbox-indicator">
        {rest.checked === "indeterminate" ? (
          <Minus aria-hidden="true" strokeWidth={3} />
        ) : (
          <Check aria-hidden="true" strokeWidth={3} />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
