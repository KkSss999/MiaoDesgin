import type { ComponentProps } from "react";
import { cx } from "../../cx";

export type AlertProps = ComponentProps<"div"> & {
  /** `destructive` marks a failure; it uses the failed state colour. */
  variant?: "default" | "destructive";
};

/** An inline message. Put an icon first and it takes its own column. */
export function Alert({ variant = "default", className, ...rest }: AlertProps) {
  return (
    <div
      role="alert"
      {...rest}
      data-variant={variant}
      className={cx("vdc-alert vdc-solid-1", className)}
    />
  );
}

export function AlertTitle({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-alert-title", className)} />;
}

export function AlertDescription({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-alert-description", className)} />;
}
