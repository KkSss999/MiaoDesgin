import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { cx } from "../../cx";
import { Button } from "../Button";
import { Alert, AlertDescription } from "../feedback/Alert";
import type { ToolApproval, ToolState } from "./types";

type ConfirmationContextValue = { approval?: ToolApproval; state: ToolState };
const ConfirmationContext = createContext<ConfirmationContextValue | null>(null);

function useConfirmation() {
  const value = use(ConfirmationContext);
  if (!value) throw new Error("Confirmation parts must be used inside <Confirmation>.");
  return value;
}

export type ConfirmationProps = ComponentProps<typeof Alert> & {
  approval?: ToolApproval;
  state: ToolState;
};

/** Asks before a tool runs, then shows what was decided. Renders nothing before approval is involved. */
export function Confirmation({ approval, state, className, ...rest }: ConfirmationProps) {
  if (!approval || state === "input-streaming" || state === "input-available") return null;
  return (
    <ConfirmationContext value={{ approval, state }}>
      <Alert {...rest} role="group" className={cx("vdc-confirmation", className)} />
    </ConfirmationContext>
  );
}

export function ConfirmationTitle({ className, ...rest }: ComponentProps<typeof AlertDescription>) {
  return <AlertDescription {...rest} className={cx("vdc-confirmation-title", className)} />;
}

export function ConfirmationRequest({ children }: { children?: ReactNode }) {
  const { state } = useConfirmation();
  return state === "approval-requested" ? children : null;
}

export function ConfirmationAccepted({ children }: { children?: ReactNode }) {
  const { approval, state } = useConfirmation();
  const shown =
    approval?.approved === true &&
    (state === "approval-responded" || state === "output-available" || state === "output-denied");
  return shown ? children : null;
}

export function ConfirmationRejected({ children }: { children?: ReactNode }) {
  const { approval, state } = useConfirmation();
  const shown =
    approval?.approved === false &&
    (state === "approval-responded" || state === "output-available" || state === "output-denied");
  return shown ? children : null;
}

export function ConfirmationActions({ className, ...rest }: ComponentProps<"div">) {
  const { state } = useConfirmation();
  if (state !== "approval-requested") return null;
  return <div {...rest} className={cx("vdc-confirmation-actions", className)} />;
}

export function ConfirmationAction({ size = "sm", ...rest }: ComponentProps<typeof Button>) {
  return <Button size={size} {...rest} />;
}
