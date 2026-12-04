import { createContext, useContext, type ComponentProps } from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cx } from "../../cx";
import type { ControlSize } from "../Button";
import type { ToggleVariant } from "./Toggle";

type GroupStyle = { variant: ToggleVariant; size: ControlSize };

const GroupStyleContext = createContext<GroupStyle>({ variant: "default", size: "md" });

export type ToggleGroupProps = ComponentProps<typeof ToggleGroupPrimitive.Root> & {
  variant?: ToggleVariant;
  size?: ControlSize;
  /** Gap between items in spacing units. `0` joins the items into one piece. */
  spacing?: number;
};

/** A row of toggles. `type="single"` picks one, `type="multiple"` picks any. */
export function ToggleGroup({
  variant = "default",
  size = "md",
  spacing = 0,
  className,
  style,
  children,
  ...rest
}: ToggleGroupProps) {
  return (
    <ToggleGroupPrimitive.Root
      {...rest}
      className={cx("vdc-toggle-group", className)}
      data-variant={variant}
      data-size={size}
      data-joined={spacing === 0 ? "" : undefined}
      style={{ ...style, gap: spacing === 0 ? undefined : `calc(var(--space-1) * ${spacing})` }}
    >
      <GroupStyleContext value={{ variant, size }}>{children}</GroupStyleContext>
    </ToggleGroupPrimitive.Root>
  );
}

export type ToggleGroupItemProps = ComponentProps<typeof ToggleGroupPrimitive.Item> & {
  variant?: ToggleVariant;
  size?: ControlSize;
};

export function ToggleGroupItem({ variant, size, className, ...rest }: ToggleGroupItemProps) {
  const group = useContext(GroupStyleContext);
  return (
    <ToggleGroupPrimitive.Item
      {...rest}
      className={cx("vdc-toggle", className)}
      data-variant={variant ?? group.variant}
      data-size={size ?? group.size}
    />
  );
}
