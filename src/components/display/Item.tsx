import type { ComponentProps } from "react";
import { Separator, Slot } from "radix-ui";
import { cx } from "../../cx";

export type ItemVariant = "default" | "outline" | "muted";
export type ItemSize = "default" | "sm";

export type ItemProps = ComponentProps<"div"> & {
  /** `default` is flat, `outline` has a hairline border, `muted` sits on a soft fill. */
  variant?: ItemVariant;
  size?: ItemSize;
  /** Render the child element (such as a link) as the item. */
  asChild?: boolean;
};

/** A row with media, text and actions. Use it for lists of things; Card is for a standalone block. */
export function Item({
  variant = "default",
  size = "default",
  asChild,
  className,
  ...rest
}: ItemProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp {...rest} className={cx("vdc-item", className)} data-variant={variant} data-size={size} />
  );
}

export type ItemMediaProps = ComponentProps<"div"> & {
  /** `icon` frames the child in a small raised tile, `image` crops it to a square. */
  variant?: "default" | "icon" | "image";
};

export function ItemMedia({ variant = "default", className, ...rest }: ItemMediaProps) {
  return <div {...rest} className={cx("vdc-item-media", className)} data-variant={variant} />;
}

export function ItemContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-item-content", className)} />;
}

export function ItemTitle({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-item-title", className)} />;
}

export function ItemDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-item-description", className)} />;
}

export function ItemActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-item-actions", className)} />;
}

export function ItemHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-item-header", className)} />;
}

export function ItemFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-item-footer", className)} />;
}

export function ItemGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div role="list" {...rest} className={cx("vdc-item-group", className)} />;
}

export function ItemSeparator({ className, ...rest }: ComponentProps<typeof Separator.Root>) {
  return <Separator.Root {...rest} className={cx("vdc-item-separator", className)} />;
}
