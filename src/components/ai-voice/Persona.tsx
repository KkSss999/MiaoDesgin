import type { ComponentProps } from "react";
import { cx } from "../../cx";

export type PersonaState = "idle" | "listening" | "thinking" | "speaking" | "asleep";
export type PersonaVariant = "obsidian" | "mana" | "opal" | "halo" | "glint" | "command";

export type PersonaProps = Omit<ComponentProps<"div">, "children"> & {
  state?: PersonaState;
  variant?: PersonaVariant;
};

/**
 * A static orb for the assistant's conversational state. Each state is a different ring
 * arrangement drawn with CSS, until motion is designed.
 */
export function Persona({
  state = "idle",
  variant = "obsidian",
  className,
  ...rest
}: PersonaProps) {
  return (
    <div
      role="img"
      aria-label={`Assistant ${state}`}
      {...rest}
      data-state={state}
      data-variant={variant}
      className={cx("vdc-persona", className)}
    >
      <span className="vdc-persona-ring" aria-hidden="true" />
      <span className="vdc-persona-core" aria-hidden="true" />
    </div>
  );
}
