import type { ComponentProps } from "react";
import { ScrollArea as S } from "radix-ui";
import { cx } from "../../cx";

export type ScrollAreaProps = ComponentProps<typeof S.Root> & {
  /** Which scrollbars to offer. Defaults to `vertical`. */
  orientation?: "vertical" | "horizontal" | "both";
};

export function ScrollArea({
  className,
  children,
  orientation = "vertical",
  ...rest
}: ScrollAreaProps) {
  return (
    <S.Root {...rest} className={cx("vdc-scroll-area", className)}>
      <S.Viewport className="vdc-scroll-viewport">{children}</S.Viewport>
      {orientation !== "horizontal" ? <ScrollBar orientation="vertical" /> : null}
      {orientation !== "vertical" ? <ScrollBar orientation="horizontal" /> : null}
      {orientation === "both" ? <S.Corner className="vdc-scroll-corner" /> : null}
    </S.Root>
  );
}

export function ScrollBar({
  className,
  orientation = "vertical",
  ...rest
}: ComponentProps<typeof S.Scrollbar>) {
  return (
    <S.Scrollbar {...rest} orientation={orientation} className={cx("vdc-scrollbar", className)}>
      <S.Thumb className="vdc-scroll-thumb" />
    </S.Scrollbar>
  );
}
