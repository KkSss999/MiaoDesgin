import type { ComponentProps } from "react";
import { cx } from "../../cx";

/** A static placeholder block. Size it with className or style. */
export function Skeleton({ className, ...rest }: ComponentProps<"div">) {
  return <div aria-hidden="true" {...rest} className={cx("vdc-skeleton", className)} />;
}
