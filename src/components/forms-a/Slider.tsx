import type { ComponentProps } from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { cx } from "../../cx";

export type SliderProps = ComponentProps<typeof SliderPrimitive.Root>;

/** Pick a number or a range. One thumb per entry in `value` or `defaultValue`. */
export function Slider({
  value,
  defaultValue,
  min = 0,
  max = 100,
  className,
  "aria-label": ariaLabel,
  ...rest
}: SliderProps) {
  const count = (value ?? defaultValue ?? [min]).length;
  return (
    <SliderPrimitive.Root
      {...rest}
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      className={cx("vdc-slider", className)}
    >
      <SliderPrimitive.Track className="vdc-slider-track">
        <SliderPrimitive.Range className="vdc-slider-range" />
      </SliderPrimitive.Track>
      {Array.from({ length: count }, (_, index) => (
        <SliderPrimitive.Thumb
          key={index}
          className="vdc-slider-thumb"
          aria-label={ariaLabel && count > 1 ? `${ariaLabel} ${index + 1}` : ariaLabel}
        />
      ))}
    </SliderPrimitive.Root>
  );
}
