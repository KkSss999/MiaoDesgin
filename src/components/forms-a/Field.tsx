import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../cx";
import { Label } from "./Label";

export type FieldProps = ComponentProps<"div"> & {
  /** `responsive` stacks in narrow containers and turns horizontal when there is room. */
  orientation?: "vertical" | "horizontal" | "responsive";
  /** Marks the field as invalid so its label, control and error read as one. */
  invalid?: boolean;
  /** Dims the whole field. */
  disabled?: boolean;
};

/** One form row: label, control, description and error. */
export function Field({
  orientation = "vertical",
  invalid,
  disabled,
  className,
  ...rest
}: FieldProps) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      data-invalid={invalid ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cx("vdc-field", className)}
      {...rest}
    />
  );
}

/** Stacks fields with even spacing. Also the container for `responsive` fields. */
export function FieldGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx("vdc-field-group", className)} {...rest} />;
}

/** A fieldset for related fields. Name it with FieldLegend. */
export function FieldSet({ className, ...rest }: ComponentProps<"fieldset">) {
  return <fieldset className={cx("vdc-field-set", className)} {...rest} />;
}

export function FieldLegend({
  variant = "legend",
  className,
  ...rest
}: ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return <legend data-variant={variant} className={cx("vdc-field-legend", className)} {...rest} />;
}

/** A label for a field. Wrap a whole Field in it to make a selectable card. */
export function FieldLabel({ className, ...rest }: ComponentProps<typeof Label>) {
  return <Label className={cx("vdc-field-label", className)} {...rest} />;
}

/** A label-sized title that is not tied to a control. */
export function FieldTitle({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx("vdc-field-title", className)} {...rest} />;
}

/** Wraps the label and description when a control sits beside them. */
export function FieldContent({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx("vdc-field-content", className)} {...rest} />;
}

export function FieldDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p className={cx("vdc-field-description", className)} {...rest} />;
}

/** A divider that can carry a short word, such as "or". */
export function FieldSeparator({ children, className, ...rest }: ComponentProps<"div">) {
  return (
    <div
      data-content={children ? "" : undefined}
      className={cx("vdc-field-separator", className)}
      {...rest}
    >
      {children ? <span className="vdc-field-separator-text">{children}</span> : null}
    </div>
  );
}

export type FieldErrorProps = ComponentProps<"div"> & {
  /** Validation results. Messages are de-duplicated. */
  errors?: Array<{ message?: string } | undefined>;
};

/** An error line in the failed color. Renders nothing without content. */
export function FieldError({ children, errors, className, ...rest }: FieldErrorProps) {
  let content: ReactNode = children;
  if (!content) {
    const messages = [...new Set((errors ?? []).map((error) => error?.message).filter(Boolean))];
    if (messages.length === 1) content = messages[0];
    else if (messages.length > 1) {
      content = (
        <ul>
          {messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      );
    }
  }
  if (!content) return null;
  return (
    <div role="alert" className={cx("vdc-field-error", className)} {...rest}>
      {content}
    </div>
  );
}
