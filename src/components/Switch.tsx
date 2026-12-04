import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";

export type SwitchProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange" | "role" | "aria-checked"
> & {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Visible label. Without it, pass `aria-label`. */
  children?: ReactNode;
};

/** An on/off setting that takes effect at once. The orange track marks "on" as a graphic. */
export function Switch({ checked, onChange, children, className, ...rest }: SwitchProps) {
  return (
    <button
      {...rest}
      type="button"
      role="switch"
      aria-checked={checked}
      className={cx("vdc-switch", className)}
      onClick={() => onChange(!checked)}
    >
      <span className="vdc-switch-track" aria-hidden="true">
        <span className="vdc-switch-thumb" />
      </span>
      {children}
    </button>
  );
}
