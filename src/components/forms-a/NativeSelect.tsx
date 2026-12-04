import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";
import type { ControlSize } from "../Button";

export type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & {
  size?: ControlSize;
};

/** The browser's own select, drawn as a sunken field. Use it for short lists and on touch. */
export function NativeSelect({ size = "md", className, disabled, ...rest }: NativeSelectProps) {
  return (
    <span
      className={cx("vdc-native-select", className)}
      data-size={size}
      data-disabled={disabled ? "" : undefined}
    >
      <select {...rest} disabled={disabled} className="vdc-native-select-input" />
      <ChevronDown aria-hidden="true" className="vdc-native-select-icon" />
    </span>
  );
}

export type NativeSelectOptionProps = ComponentProps<"option">;

export function NativeSelectOption(props: NativeSelectOptionProps) {
  return <option {...props} />;
}

export type NativeSelectOptGroupProps = ComponentProps<"optgroup">;

export function NativeSelectOptGroup(props: NativeSelectOptGroupProps) {
  return <optgroup {...props} />;
}
