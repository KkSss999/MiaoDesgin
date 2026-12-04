import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../cx";
import type { ControlSize } from "./Button";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: ControlSize;
  /** Leading icon, such as a search glass. */
  icon?: ReactNode;
  ref?: Ref<HTMLInputElement>;
};

/** A sunken text field. The focus ring sits on the field, not on the bare input. */
export function Input({ size = "md", icon, className, disabled, ...rest }: InputProps) {
  return (
    <span
      className={cx("vdc-input", className)}
      data-size={size}
      data-disabled={disabled ? "" : undefined}
    >
      {icon}
      <input {...rest} disabled={disabled} />
    </span>
  );
}
