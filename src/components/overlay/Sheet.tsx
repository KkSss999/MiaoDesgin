import type { ComponentProps } from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cx } from "../../cx";

export type SheetSide = "top" | "right" | "bottom" | "left";

export const Sheet = D.Root;
export const SheetTrigger = D.Trigger;
export const SheetClose = D.Close;
export const SheetPortal = D.Portal;

export function SheetOverlay({ className, ...rest }: ComponentProps<typeof D.Overlay>) {
  return <D.Overlay {...rest} className={cx("vdc-overlay", className)} />;
}

export type SheetContentProps = ComponentProps<typeof D.Content> & {
  /** The edge the sheet is attached to. Defaults to `right`. */
  side?: SheetSide;
  showCloseButton?: boolean;
};

/** A dialog attached to a window edge. */
export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...rest
}: SheetContentProps) {
  return (
    <D.Portal>
      <SheetOverlay />
      <D.Content {...rest} data-side={side} className={cx("vdc-sheet vdc-solid-3", className)}>
        {children}
        {showCloseButton ? (
          <D.Close className="vdc-dialog-close" aria-label="Close">
            <X aria-hidden="true" />
          </D.Close>
        ) : null}
      </D.Content>
    </D.Portal>
  );
}

export function SheetHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-header", className)} />;
}

export function SheetFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-footer", className)} />;
}

export function SheetTitle({ className, ...rest }: ComponentProps<typeof D.Title>) {
  return <D.Title {...rest} className={cx("vdc-dialog-title", className)} />;
}

export function SheetDescription({ className, ...rest }: ComponentProps<typeof D.Description>) {
  return <D.Description {...rest} className={cx("vdc-dialog-description", className)} />;
}
