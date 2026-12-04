import type { ComponentProps, MouseEvent } from "react";
import { cx } from "../../cx";
import { Button } from "../Button";

export type InputGroupProps = ComponentProps<"div">;

/** One sunken field that holds an input plus icons, text and buttons. */
export function InputGroup({ className, ...rest }: InputGroupProps) {
  return <div role="group" className={cx("vdc-input-group", className)} {...rest} />;
}

export type InputGroupAddonProps = ComponentProps<"div"> & {
  align?: "inline-start" | "inline-end" | "block-start" | "block-end";
};

/** A strip inside the group. Clicking it moves focus to the group's input. */
export function InputGroupAddon({
  align = "inline-start",
  className,
  onClick,
  ...rest
}: InputGroupAddonProps) {
  const focusInput = (event: MouseEvent<HTMLDivElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || (event.target as HTMLElement).closest("button")) return;
    event.currentTarget.parentElement
      ?.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
      ?.focus();
  };
  return (
    <div
      className={cx("vdc-input-group-addon", className)}
      data-align={align}
      onClick={focusInput}
      {...rest}
    />
  );
}

export type InputGroupButtonProps = Omit<ComponentProps<typeof Button>, "size"> & {
  size?: "xs" | "sm" | "icon-xs" | "icon-sm";
};

export function InputGroupButton({
  size = "xs",
  variant = "ghost",
  className,
  ...rest
}: InputGroupButtonProps) {
  return (
    <Button
      variant={variant}
      size="sm"
      data-ig-size={size}
      className={cx("vdc-input-group-button", className)}
      {...rest}
    />
  );
}

export function InputGroupText({ className, ...rest }: ComponentProps<"span">) {
  return <span className={cx("vdc-input-group-text", className)} {...rest} />;
}

export function InputGroupInput({ className, ...rest }: ComponentProps<"input">) {
  return <input className={cx("vdc-input-group-control", className)} {...rest} />;
}

export function InputGroupTextarea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cx("vdc-input-group-control", className)} {...rest} />;
}
