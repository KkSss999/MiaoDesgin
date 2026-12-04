import type { CSSProperties, ElementType, ComponentPropsWithoutRef } from "react";
import { cx } from "../../cx";

export type ShimmerProps<T extends ElementType = "p"> = {
  children: string;
  /** The element to render. Defaults to `p`. */
  as?: T;
  className?: string;
  /** Seconds per sweep. Kept for when motion arrives; the text is static for now. */
  duration?: number;
  /** Width of the highlight, as a multiple of the text length. Kept for when motion arrives. */
  spread?: number;
} & Omit<ComponentPropsWithoutRef<T>, "children" | "className">;

/** Text in a tinted ink to say "working on it". No sweep until motion is designed. */
export function Shimmer<T extends ElementType = "p">({
  children,
  as,
  className,
  duration = 2,
  spread = 2,
  style,
  ...rest
}: ShimmerProps<T>) {
  const Component: ElementType = as ?? "p";
  const vars = {
    "--vdc-shimmer-duration": `${duration}s`,
    "--vdc-shimmer-spread": `${children.length * spread}ch`,
    ...(style as CSSProperties | undefined),
  } as CSSProperties;
  return (
    <Component {...rest} style={vars} className={cx("vdc-shimmer", className)}>
      {children}
    </Component>
  );
}
