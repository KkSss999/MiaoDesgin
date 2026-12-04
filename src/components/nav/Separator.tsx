import type { ComponentProps } from "react";
import { Separator as S } from "radix-ui";
import { cx } from "../../cx";

/** A hairline. Decorative by default, so screen readers skip it. */
export function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...rest
}: ComponentProps<typeof S.Root>) {
  return (
    <S.Root
      {...rest}
      orientation={orientation}
      decorative={decorative}
      className={cx("vdc-separator", className)}
    />
  );
}
