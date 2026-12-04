import type { ComponentProps } from "react";
import { Separator } from "radix-ui";
import { cx } from "../../cx";

export type ButtonGroupProps = ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
};

/** Joins buttons, inputs and selects into one bar with shared corners. */
export function ButtonGroup({ orientation = "horizontal", className, ...rest }: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      className={cx("vdc-button-group", className)}
      {...rest}
    />
  );
}

/** Static text inside the bar, such as a unit or a prefix. */
export function ButtonGroupText({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx("vdc-button-group-text", className)} {...rest} />;
}

export function ButtonGroupSeparator({
  orientation = "vertical",
  className,
  ...rest
}: ComponentProps<typeof Separator.Root>) {
  return (
    <Separator.Root
      orientation={orientation}
      decorative
      className={cx("vdc-button-group-separator", className)}
      {...rest}
    />
  );
}
