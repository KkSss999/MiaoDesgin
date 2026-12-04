import type { ComponentProps } from "react";
import { cx } from "../../cx";

export type TextareaProps = ComponentProps<"textarea">;

/** A sunken multi-line field. It grows with its content and can be resized vertically. */
export function Textarea({ className, ...rest }: TextareaProps) {
  return <textarea {...rest} className={cx("vdc-textarea", className)} />;
}
