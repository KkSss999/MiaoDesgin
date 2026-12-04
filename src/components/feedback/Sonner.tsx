import { Toaster as SonnerToaster, toast } from "sonner";
import type { ComponentProps } from "react";
import { cx } from "../../cx";

export type ToasterProps = ComponentProps<typeof SonnerToaster>;

/** Mount once near the app root, then call `toast()` from anywhere. */
export function Toaster({ className, toastOptions, ...rest }: ToasterProps) {
  return (
    <SonnerToaster
      position="bottom-right"
      {...rest}
      className={cx("vdc-toaster", className)}
      toastOptions={{
        ...toastOptions,
        unstyled: true,
        classNames: {
          toast: "vdc-toast vdc-solid-3",
          title: "vdc-toast-title",
          description: "vdc-toast-description",
          actionButton: "vdc-toast-action",
          cancelButton: "vdc-toast-cancel",
          closeButton: "vdc-toast-close",
          icon: "vdc-toast-icon",
          error: "vdc-toast-error",
          success: "vdc-toast-success",
          ...toastOptions?.classNames,
        },
      }}
    />
  );
}

export { toast };
