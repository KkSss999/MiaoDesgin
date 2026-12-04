import type { ComponentProps } from "react";
import { cx } from "../../cx";

export function Kbd({ className, ...rest }: ComponentProps<"kbd">) {
  return <kbd {...rest} className={cx("vdc-kbd", className)} />;
}

export function KbdGroup({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-kbd-group", className)} />;
}
