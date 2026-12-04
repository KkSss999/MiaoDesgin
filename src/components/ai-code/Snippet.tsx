import { createContext, useContext, type ComponentProps } from "react";
import { Check, Copy } from "lucide-react";
import { cx } from "../../cx";
import { IconButton } from "../Button";
import { useCopy } from "./hooks";

const SnippetContext = createContext({ code: "" });

export type SnippetProps = ComponentProps<"div"> & { code: string };

/** A one-line command or code reference with a copy button. */
export function Snippet({ code, className, ...rest }: SnippetProps) {
  return (
    <SnippetContext.Provider value={{ code }}>
      <div {...rest} role="group" className={cx("vdc-snippet vdc-sunken", className)} />
    </SnippetContext.Provider>
  );
}

export function SnippetAddon({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-snippet-addon", className)} />;
}

export function SnippetText({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-snippet-text", className)} />;
}

export function SnippetInput({
  className,
  ...rest
}: Omit<ComponentProps<"input">, "readOnly" | "value">) {
  const { code } = useContext(SnippetContext);
  return (
    <input
      aria-label="Code"
      {...rest}
      readOnly
      value={code}
      className={cx("vdc-snippet-input", className)}
    />
  );
}

export type SnippetCopyButtonProps = Omit<ComponentProps<"button">, "onError"> & {
  onCopy?: () => void;
  onError?: (error: Error) => void;
  timeout?: number;
};

export function SnippetCopyButton({
  onCopy,
  onError,
  timeout = 2000,
  children,
  ref,
  ...rest
}: SnippetCopyButtonProps) {
  const { code } = useContext(SnippetContext);
  const [copied, copy] = useCopy({ timeout, onCopy, onError });
  return (
    <IconButton
      {...rest}
      ref={ref}
      size="sm"
      label={copied ? "Copied" : "Copy"}
      onClick={() => void copy(code)}
    >
      {children ?? (copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
    </IconButton>
  );
}
