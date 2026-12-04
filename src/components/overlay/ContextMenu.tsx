import type { ComponentProps } from "react";
import { ContextMenu as M } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";
import { cx } from "../../cx";

export const ContextMenu = M.Root;
export const ContextMenuTrigger = M.Trigger;

export const ContextMenuPortal = M.Portal;
export const ContextMenuGroup = M.Group;
export const ContextMenuRadioGroup = M.RadioGroup;
export const ContextMenuSub = M.Sub;

export function ContextMenuContent({ className, ...rest }: ComponentProps<typeof M.Content>) {
  return (
    <M.Portal>
      <M.Content {...rest} className={cx("vdc-menu vdc-solid-3", className)} />
    </M.Portal>
  );
}

export function ContextMenuSubContent({ className, ...rest }: ComponentProps<typeof M.SubContent>) {
  return (
    <M.Portal>
      <M.SubContent {...rest} className={cx("vdc-menu vdc-solid-3", className)} />
    </M.Portal>
  );
}

export type ContextMenuItemProps = ComponentProps<typeof M.Item> & {
  /** Indent the item to line up with items that have a check or radio indicator. */
  inset?: boolean;
  variant?: "default" | "destructive";
};

export function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...rest
}: ContextMenuItemProps) {
  return (
    <M.Item
      {...rest}
      className={cx("vdc-menu-item", className)}
      data-inset={inset ? "" : undefined}
      data-variant={variant}
    />
  );
}

export function ContextMenuCheckboxItem({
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

export function ContextMenuRadioItem({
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

export function ContextMenuLabel({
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

export function ContextMenuSeparator({ className, ...rest }: ComponentProps<typeof M.Separator>) {
  return <M.Separator {...rest} className={cx("vdc-menu-separator", className)} />;
}

export function ContextMenuShortcut({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-menu-shortcut", className)} />;
}

export function ContextMenuSubTrigger({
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
