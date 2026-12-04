import type { ComponentProps } from "react";
import { Drawer as V } from "vaul";
import { cx } from "../../cx";

export function Drawer(props: ComponentProps<typeof V.Root>) {
  return <V.Root {...props} />;
}
export const DrawerTrigger = V.Trigger;
export const DrawerPortal = V.Portal;
export const DrawerClose = V.Close;

export function DrawerOverlay({ className, ...rest }: ComponentProps<typeof V.Overlay>) {
  return <V.Overlay {...rest} className={cx("vdc-overlay", className)} />;
}

/** A drag-to-dismiss panel. Set `direction` on `Drawer`; the default is the bottom edge. */
export function DrawerContent({ className, children, ...rest }: ComponentProps<typeof V.Content>) {
  return (
    <V.Portal>
      <DrawerOverlay />
      <V.Content {...rest} className={cx("vdc-drawer vdc-solid-3", className)}>
        <div className="vdc-drawer-handle" aria-hidden="true" />
        {children}
      </V.Content>
    </V.Portal>
  );
}

export function DrawerHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-header", className)} />;
}

export function DrawerFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-footer", className)} />;
}

export function DrawerTitle({ className, ...rest }: ComponentProps<typeof V.Title>) {
  return <V.Title {...rest} className={cx("vdc-dialog-title", className)} />;
}

export function DrawerDescription({ className, ...rest }: ComponentProps<typeof V.Description>) {
  return <V.Description {...rest} className={cx("vdc-dialog-description", className)} />;
}
