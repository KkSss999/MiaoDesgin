import type { ComponentProps } from "react";
import { Menubar as M } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";
import { cx } from "../../cx";

export function Menubar({ className, ...rest }: ComponentProps<typeof M.Root>) {
  return <M.Root {...rest} className={cx("vdc-menubar vdc-solid-1", className)} />;
}
export const MenubarMenu = M.Menu;

export function MenubarTrigger({ className, ...rest }: ComponentProps<typeof M.Trigger>) {
  return <M.Trigger {...rest} className={cx("vdc-menubar-trigger", className)} />;
}

export const MenubarPortal = M.Portal;
export const MenubarGroup = M.Group;
export const MenubarRadioGroup = M.RadioGroup;
export const MenubarSub = M.Sub;

export function MenubarContent({
  className,
  align = "start",
  sideOffset = 8,
  ...rest
}: ComponentProps<typeof M.Content>) {
  return (
    <M.Portal>
      <M.Content
        {...rest}
        align={align}
        sideOffset={sideOffset}
        className={cx("vdc-menu vdc-solid-3", className)}
      />
    </M.Portal>
  );
}

export function MenubarSubContent({ className, ...rest }: ComponentProps<typeof M.SubContent>) {
  return (
    <M.Portal>
      <M.SubContent {...rest} className={cx("vdc-menu vdc-solid-3", className)} />
    </M.Portal>
  );
}

export type MenubarItemProps = ComponentProps<typeof M.Item> & {
  /** Indent the item to line up with items that have a check or radio indicator. */
  inset?: boolean;
  variant?: "default" | "destructive";
};

export function MenubarItem({ className, inset, variant = "default", ...rest }: MenubarItemProps) {
  return (
    <M.Item
      {...rest}
      className={cx("vdc-menu-item", className)}
      data-inset={inset ? "" : undefined}
      data-variant={variant}
    />
  );
}

export function MenubarCheckboxItem({
  className,
  children,
  ...rest
}: ComponentProps<typeof M.CheckboxItem>) {
  return (
    <M.CheckboxItem {...rest} className={cx("vdc-menu-item", className)} data-indicator="">
      <span className="vdc-menu-indicator">
        <M.ItemIndicator>
          <Check aria-hidden="true" />
        </M.ItemIndicator>
      </span>
      {children}
    </M.CheckboxItem>
  );
}

export function MenubarRadioItem({
  className,
  children,
  ...rest
}: ComponentProps<typeof M.RadioItem>) {
  return (
    <M.RadioItem {...rest} className={cx("vdc-menu-item", className)} data-indicator="">
      <span className="vdc-menu-indicator">
        <M.ItemIndicator>
          <span className="vdc-menu-dot" />
        </M.ItemIndicator>
      </span>
      {children}
    </M.RadioItem>
  );
}

export function MenubarLabel({
  className,
  inset,
  ...rest
}: ComponentProps<typeof M.Label> & { inset?: boolean }) {
  return (
    <M.Label
      {...rest}
      className={cx("vdc-menu-label", className)}
      data-inset={inset ? "" : undefined}
    />
  );
}

export function MenubarSeparator({ className, ...rest }: ComponentProps<typeof M.Separator>) {
  return <M.Separator {...rest} className={cx("vdc-menu-separator", className)} />;
}

export function MenubarShortcut({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-menu-shortcut", className)} />;
}

export function MenubarSubTrigger({
  className,
  inset,
  children,
  ...rest
}: ComponentProps<typeof M.SubTrigger> & { inset?: boolean }) {
  return (
    <M.SubTrigger
      {...rest}
      className={cx("vdc-menu-item", className)}
      data-inset={inset ? "" : undefined}
    >
      {children}
      <ChevronRight className="vdc-menu-chevron" aria-hidden="true" />
    </M.SubTrigger>
  );
}
