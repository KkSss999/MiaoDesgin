import type { ComponentProps } from "react";
import { NavigationMenu as N } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";

export type NavigationMenuProps = ComponentProps<typeof N.Root> & {
  /** Show submenus in one shared viewport under the bar. Defaults to true. */
  viewport?: boolean;
};

export function NavigationMenu({
  className,
  children,
  viewport = true,
  ...rest
}: NavigationMenuProps) {
  return (
    <N.Root {...rest} className={cx("vdc-navmenu", className)}>
      {children}
      {viewport ? <NavigationMenuViewport /> : null}
    </N.Root>
  );
}

export function NavigationMenuList({ className, ...rest }: ComponentProps<typeof N.List>) {
  return <N.List {...rest} className={cx("vdc-navmenu-list", className)} />;
}

export function NavigationMenuItem({ className, ...rest }: ComponentProps<typeof N.Item>) {
  return <N.Item {...rest} className={cx("vdc-navmenu-item", className)} />;
}

export function NavigationMenuTrigger({
  className,
  children,
  ...rest
}: ComponentProps<typeof N.Trigger>) {
  return (
    <N.Trigger {...rest} className={cx("vdc-navmenu-trigger", className)}>
      {children}
      <ChevronDown className="vdc-navmenu-chevron" aria-hidden="true" />
    </N.Trigger>
  );
}

export function NavigationMenuContent({ className, ...rest }: ComponentProps<typeof N.Content>) {
  return <N.Content {...rest} className={cx("vdc-navmenu-content", className)} />;
}

export function NavigationMenuLink({ className, ...rest }: ComponentProps<typeof N.Link>) {
  return <N.Link {...rest} className={cx("vdc-navmenu-link", className)} />;
}

export function NavigationMenuViewport({ className, ...rest }: ComponentProps<typeof N.Viewport>) {
  return (
    <div className="vdc-navmenu-viewport-wrap">
      <N.Viewport {...rest} className={cx("vdc-navmenu-viewport vdc-solid-3", className)} />
    </div>
  );
}

export function NavigationMenuIndicator({
  className,
  ...rest
}: ComponentProps<typeof N.Indicator>) {
  return (
    <N.Indicator {...rest} className={cx("vdc-navmenu-indicator", className)}>
      <div className="vdc-navmenu-arrow" />
    </N.Indicator>
  );
}

/** Class for a plain link that should look like a trigger in the bar. */
export const navigationMenuTriggerClass = "vdc-navmenu-trigger";
