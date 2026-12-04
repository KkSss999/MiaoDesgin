import type { ComponentProps } from "react";
import { cx } from "../../cx";

export function Empty({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-empty", className)} />;
}

export function EmptyHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-empty-header", className)} />;
}

export type EmptyMediaProps = ComponentProps<"div"> & {
  /** `icon` puts the media in a raised tile; `default` leaves it bare. */
  variant?: "default" | "icon";
};

export function EmptyMedia({ variant = "default", className, ...rest }: EmptyMediaProps) {
  return <div {...rest} data-variant={variant} className={cx("vdc-empty-media", className)} />;
}

export function EmptyTitle({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-empty-title", className)} />;
}

export function EmptyDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-empty-description", className)} />;
}

export function EmptyContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-empty-content", className)} />;
}
