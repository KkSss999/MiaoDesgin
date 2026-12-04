import type { ComponentProps } from "react";
import { AlertDialog as A } from "radix-ui";
import { cx } from "../../cx";

export const AlertDialog = A.Root;
export const AlertDialogTrigger = A.Trigger;
export const AlertDialogPortal = A.Portal;

export function AlertDialogOverlay({ className, ...rest }: ComponentProps<typeof A.Overlay>) {
  return <A.Overlay {...rest} className={cx("vdc-overlay", className)} />;
}

/** A modal that asks for a decision. It has no close button and ignores outside clicks. */
export function AlertDialogContent({ className, ...rest }: ComponentProps<typeof A.Content>) {
  return (
    <A.Portal>
      <AlertDialogOverlay />
      <A.Content {...rest} className={cx("vdc-dialog vdc-solid-3", className)} />
    </A.Portal>
  );
}

export function AlertDialogHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-header", className)} />;
}

export function AlertDialogFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-dialog-footer", className)} />;
}

export function AlertDialogTitle({ className, ...rest }: ComponentProps<typeof A.Title>) {
  return <A.Title {...rest} className={cx("vdc-dialog-title", className)} />;
}

export function AlertDialogDescription({
  className,
  ...rest
}: ComponentProps<typeof A.Description>) {
  return <A.Description {...rest} className={cx("vdc-dialog-description", className)} />;
}

/** The confirming action: a primary button. Pass `data-variant` to restyle it. */
export function AlertDialogAction({ className, ...rest }: ComponentProps<typeof A.Action>) {
  return (
    <A.Action
      data-variant="primary"
      data-size="md"
      {...rest}
      className={cx("vdc-button", className)}
    />
  );
}

/** The dismissing action: a secondary button. It takes initial focus. */
export function AlertDialogCancel({ className, ...rest }: ComponentProps<typeof A.Cancel>) {
  return (
    <A.Cancel
      data-variant="secondary"
      data-size="md"
      {...rest}
      className={cx("vdc-button", className)}
    />
  );
}
