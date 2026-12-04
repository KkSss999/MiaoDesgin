import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { Switch } from "../Switch";
import { Badge } from "../feedback/Badge";
import { useControllable, useCopy } from "./hooks";

const RootContext = createContext({ showValues: false, setShowValues: (_: boolean) => {} });
const VariableContext = createContext({ name: "", value: "" });

export type EnvironmentVariablesProps = Omit<ComponentProps<"div">, "children"> & {
  showValues?: boolean;
  defaultShowValues?: boolean;
  onShowValuesChange?: (show: boolean) => void;
  children?: ReactNode;
};

export function EnvironmentVariables({
  showValues,
  defaultShowValues = false,
  onShowValuesChange,
  className,
  ...rest
}: EnvironmentVariablesProps) {
  const [shown, setShown] = useControllable({
    value: showValues,
    defaultValue: defaultShowValues,
    onChange: onShowValuesChange,
  });
  return (
    <RootContext.Provider value={{ showValues: shown, setShowValues: setShown }}>
      <div {...rest} className={cx("vdc-env vdc-solid-2", className)} />
    </RootContext.Provider>
  );
}

export function EnvironmentVariablesHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-env-header", className)} />;
}

export function EnvironmentVariablesTitle({ className, children, ...rest }: ComponentProps<"h3">) {
  return (
    <h3 {...rest} className={cx("vdc-env-title", className)}>
      {children ?? "Environment Variables"}
    </h3>
  );
}

/** A switch bound to the root's `showValues`. */
export function EnvironmentVariablesToggle({
  children,
  ...rest
}: Omit<ComponentProps<typeof Switch>, "checked" | "onChange">) {
  const { showValues, setShowValues } = useContext(RootContext);
  return (
    <Switch aria-label="Show values" {...rest} checked={showValues} onChange={setShowValues}>
      {children ?? "Show values"}
    </Switch>
  );
}

export function EnvironmentVariablesContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-env-content", className)} />;
}

export type EnvironmentVariableProps = Omit<ComponentProps<"div">, "children"> & {
  name: string;
  value: string;
  children?: ReactNode;
};

export function EnvironmentVariable({
  name,
  value,
  className,
  children,
  ...rest
}: EnvironmentVariableProps) {
  return (
    <VariableContext.Provider value={{ name, value }}>
      <div {...rest} className={cx("vdc-env-variable", className)}>
        {children ?? (
          <>
            <EnvironmentVariableGroup>
              <EnvironmentVariableName />
            </EnvironmentVariableGroup>
            <EnvironmentVariableValue />
          </>
        )}
      </div>
    </VariableContext.Provider>
  );
}

export function EnvironmentVariableGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-env-group", className)} />;
}

export function EnvironmentVariableName({ className, children, ...rest }: ComponentProps<"span">) {
  const { name } = useContext(VariableContext);
  return (
    <span {...rest} className={cx("vdc-env-name", className)}>
      {children ?? name}
    </span>
  );
}

export function EnvironmentVariableValue({ className, children, ...rest }: ComponentProps<"span">) {
  const { value } = useContext(VariableContext);
  const { showValues } = useContext(RootContext);
  return (
    <span
      {...rest}
      data-masked={showValues ? undefined : ""}
      className={cx("vdc-env-value", className)}
    >
      {children ?? (showValues ? value : "•".repeat(Math.min(Math.max(value.length, 8), 24)))}
    </span>
  );
}

export type EnvironmentVariableCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  copyFormat?: "name" | "value" | "export";
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export function EnvironmentVariableCopyButton({
  copyFormat = "value",
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: EnvironmentVariableCopyButtonProps) {
  const { name, value } = useContext(VariableContext);
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  const text =
    copyFormat === "name" ? name : copyFormat === "export" ? `export ${name}="${value}"` : value;
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : `Copy ${copyFormat === "export" ? "export line" : copyFormat}`}
      onClick={() => void copy(text)}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}

export function EnvironmentVariableRequired({ children, ...rest }: ComponentProps<typeof Badge>) {
  return (
    <Badge variant="secondary" {...rest}>
      {children ?? "Required"}
    </Badge>
  );
}
