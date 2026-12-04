import { useContext, type ComponentProps } from "react";
import { OTPInput, OTPInputContext } from "input-otp";

export { REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { Minus } from "lucide-react";
import { cx } from "../../cx";

export type InputOTPProps = ComponentProps<typeof OTPInput>;

/** A one-time code field. One hidden input drives the slots, so paste and autofill work. */
export function InputOTP({ className, containerClassName, ...rest }: InputOTPProps) {
  return (
    <OTPInput
      containerClassName={cx("vdc-input-otp", containerClassName)}
      className={cx("vdc-input-otp-input", className)}
      {...rest}
    />
  );
}

export function InputOTPGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cx("vdc-input-otp-group", className)} {...rest} />;
}

export function InputOTPSlot({
  index,
  className,
  ...rest
}: ComponentProps<"div"> & { index: number }) {
  const slot = useContext(OTPInputContext).slots[index];
  return (
    <div
      className={cx("vdc-input-otp-slot", className)}
      data-active={slot?.isActive ? "" : undefined}
      {...rest}
    >
      {slot?.char}
      {slot?.hasFakeCaret ? <span className="vdc-input-otp-caret" aria-hidden="true" /> : null}
    </div>
  );
}

export function InputOTPSeparator(props: ComponentProps<"div">) {
  return (
    <div role="separator" className="vdc-input-otp-separator" {...props}>
      <Minus aria-hidden="true" />
    </div>
  );
}
