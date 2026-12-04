import type { ComponentProps } from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cx } from "../../cx";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogPortal = D.Portal;
export const DialogClose = D.Close;

export function DialogOverlay({ className, ...rest }: ComponentProps<typeof D.Overlay>) {
  return <D.Overlay {...rest} className={cx("vdc-overlay", className)} />;
}

export type DialogContentProps = ComponentProps<typeof D.Content> & {
  /** Show the corner close button. Defaults to true. */
  showCloseButton?: boolean;
};

/** A centred modal at solid level 3 over a low shade backdrop. */
export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...rest
}: DialogContentProps) {
  return (
    <D.Portal>
      <DialogOverlay />
      <D.Content {...rest} className={cx("vdc-dialog vdc-solid-3", className)}>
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

export function DialogHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-header", className)} />;
}

export function DialogFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-footer", className)} />;
}

export function DialogTitle({ className, ...rest }: ComponentProps<typeof D.Title>) {
  return <D.Title {...rest} className={cx("vdc-dialog-title", className)} />;
}

export function DialogDescription({ className, ...rest }: ComponentProps<typeof D.Description>) {
  return <D.Description {...rest} className={cx("vdc-dialog-description", className)} />;
}
