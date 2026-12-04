import type { HTMLAttributes } from "react";
import { cx } from "../cx";

/** running: Miao is working. waiting: needs the owner. unknown: the result is not confirmed. */
export type StatusKind = "running" | "waiting" | "done" | "failed" | "unknown";

export type StatusProps = HTMLAttributes<HTMLSpanElement> & {
  kind: StatusKind;
};

/** A dot plus words. The words always carry the meaning; colour only repeats it. */
export function Status({ kind, className, ...rest }: StatusProps) {
  return <span {...rest} className={cx("vdc-status", className)} data-kind={kind} />;
}
