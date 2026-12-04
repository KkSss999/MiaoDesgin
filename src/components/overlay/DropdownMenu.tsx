import type { ComponentProps } from "react";
import { DropdownMenu as M } from "radix-ui";
import { Check, ChevronRight } from "lucide-react";
import { cx } from "../../cx";

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;

export const DropdownMenuPortal = M.Portal;
export const DropdownMenuGroup = M.Group;
export const DropdownMenuRadioGroup = M.RadioGroup;
export const DropdownMenuSub = M.Sub;

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  ...rest
}: ComponentProps<typeof M.Content>) {
  return (
    <M.Portal>
      <M.Content
        {...rest}
        sideOffset={sideOffset}
        className={cx("vdc-menu vdc-solid-3", className)}
      />
    </M.Portal>
  );
}

export function DropdownMenuSubContent({
  className,
  ...rest
}: ComponentProps<typeof M.SubContent>) {
  return (
    <M.Portal>
      <M.SubContent {...rest} className={cx("vdc-menu vdc-solid-3", className)} />
    </M.Portal>
  );
}

export type DropdownMenuItemProps = ComponentProps<typeof M.Item> & {
  /** Indent the item to line up with items that have a check or radio indicator. */
  inset?: boolean;
  variant?: "default" | "destructive";
};

export function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...rest
}: DropdownMenuItemProps) {
  return (
    <M.Item
      {...rest}
      className={cx("vdc-menu-item", className)}
      data-inset={inset ? "" : undefined}
      data-variant={variant}
    />
  );
}

export function DropdownMenuCheckboxItem({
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

export function DropdownMenuRadioItem({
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

export function DropdownMenuLabel({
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

export function DropdownMenuSeparator({ className, ...rest }: ComponentProps<typeof M.Separator>) {
  return <M.Separator {...rest} className={cx("vdc-menu-separator", className)} />;
}

export function DropdownMenuShortcut({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-menu-shortcut", className)} />;
}

export function DropdownMenuSubTrigger({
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
