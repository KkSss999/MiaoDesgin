import type { ComponentProps } from "react";
import { AspectRatio as A } from "radix-ui";
import { cx } from "../../cx";

export type AspectRatioProps = ComponentProps<typeof A.Root>;

/** Holds its child at a fixed width-to-height `ratio`, such as `16 / 9`. */
export function AspectRatio({ className, ...rest }: AspectRatioProps) {
  return <A.Root {...rest} className={cx("vdc-aspect-ratio", className)} />;
}
