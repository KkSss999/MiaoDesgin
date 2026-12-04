import type { ComponentProps } from "react";
import { Command as C } from "cmdk";
import { Search } from "lucide-react";
import { cx } from "../../cx";

export type CommandProps = ComponentProps<typeof C>;

/** A searchable list with arrow-key navigation. Compose it inside a Popover for pickers. */
export function Command({ className, ...rest }: CommandProps) {
  return <C {...rest} className={cx("vdc-command", className)} />;
}

export type CommandInputProps = ComponentProps<typeof C.Input>;

export function CommandInput({ className, ...rest }: CommandInputProps) {
  return (
    <div className="vdc-command-search" cmdk-input-wrapper="">
      <Search aria-hidden="true" />
      <C.Input {...rest} className={cx("vdc-command-input", className)} />
    </div>
  );
}

export function CommandList({ className, ...rest }: ComponentProps<typeof C.List>) {
  return <C.List {...rest} className={cx("vdc-command-list", className)} />;
}

export function CommandEmpty({ className, ...rest }: ComponentProps<typeof C.Empty>) {
  return <C.Empty {...rest} className={cx("vdc-command-empty", className)} />;
}

export function CommandGroup({ className, ...rest }: ComponentProps<typeof C.Group>) {
  return <C.Group {...rest} className={cx("vdc-command-group", className)} />;
}

export function CommandItem({ className, ...rest }: ComponentProps<typeof C.Item>) {
  return <C.Item {...rest} className={cx("vdc-command-item", className)} />;
}

export function CommandSeparator({ className, ...rest }: ComponentProps<typeof C.Separator>) {
  return <C.Separator {...rest} className={cx("vdc-command-separator", className)} />;
}

/** A key hint pushed to the end of an item, such as `⌘K`. */
export function CommandShortcut({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-command-shortcut", className)} />;
}
