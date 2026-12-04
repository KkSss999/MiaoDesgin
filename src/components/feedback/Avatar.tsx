import type { ComponentProps } from "react";
import { Avatar as AvatarPrimitive } from "radix-ui";
import { cx } from "../../cx";

export type AvatarProps = ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "sm" | "md" | "lg";
};

export function Avatar({ size = "md", className, ...rest }: AvatarProps) {
  return (
    <AvatarPrimitive.Root {...rest} data-size={size} className={cx("vdc-avatar", className)} />
  );
}

export function AvatarImage({ className, ...rest }: ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image {...rest} className={cx("vdc-avatar-image", className)} />;
}

export function AvatarFallback({
  className,
  ...rest
}: ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return <AvatarPrimitive.Fallback {...rest} className={cx("vdc-avatar-fallback", className)} />;
}

/** Overlaps its avatars. Avatars keep their own size. */
export function AvatarGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div role="group" {...rest} className={cx("vdc-avatar-group", className)} />;
}
