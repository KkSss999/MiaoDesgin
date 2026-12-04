import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../cx";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ControlSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `primary` is the one solid ink button in a view. Defaults to `secondary`. */
  variant?: ButtonVariant;
  size?: ControlSize;
  /** Leading icon, sized by the button. */
  icon?: ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={cx("vdc-button", className)}
      data-variant={variant}
      data-size={size}
    >
      {icon}
      {children}
    </button>
  );
}

export type IconButtonProps = Omit<ButtonProps, "icon" | "children"> & {
  /** Read by screen readers and shown as the tooltip; an icon alone names nothing. */
  label: string;
  children: ReactNode;
};

export function IconButton({
  label,
  variant = "ghost",
  title,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <Button {...rest} variant={variant} aria-label={label} title={title ?? label} data-icon-only="">
      {children}
    </Button>
  );
}
