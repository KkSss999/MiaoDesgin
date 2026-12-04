import type { ComponentProps, ReactNode } from "react";
import { cx } from "../../cx";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../forms-b/Command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../overlay/Dialog";

export const ModelSelector = Dialog;
export const ModelSelectorTrigger = DialogTrigger;

export type ModelSelectorContentProps = Omit<ComponentProps<typeof DialogContent>, "title"> & {
  /** Names the dialog for screen readers. It is not drawn. */
  title?: ReactNode;
};

/** A dialog that holds a searchable list. Put the input, list and groups inside it. */
export function ModelSelectorContent({
  title = "Model Selector",
  className,
  children,
  ...rest
}: ModelSelectorContentProps) {
  return (
    <DialogContent
      aria-describedby={undefined}
      showCloseButton={false}
      {...rest}
      className={cx("vdc-model-selector", className)}
    >
      <DialogTitle className="vdc-ai-sr-only">{title}</DialogTitle>
      <DialogDescription className="vdc-ai-sr-only">Search and choose a model.</DialogDescription>
      <Command className="vdc-model-selector-command">{children}</Command>
    </DialogContent>
  );
}

export const ModelSelectorInput = CommandInput;
export const ModelSelectorList = CommandList;
export const ModelSelectorEmpty = CommandEmpty;
export const ModelSelectorGroup = CommandGroup;
export const ModelSelectorItem = CommandItem;
export const ModelSelectorShortcut = CommandShortcut;
export const ModelSelectorSeparator = CommandSeparator;

export type ModelSelectorLogoProps = ComponentProps<"span"> & {
  /** Provider id such as `openai` or `anthropic`. The mark shows its first letter. */
  provider: string;
};

/** A placeholder mark for a provider: a round chip with its first letter. */
export function ModelSelectorLogo({ provider, className, ...rest }: ModelSelectorLogoProps) {
  return (
    <span
      role="img"
      aria-label={provider}
      {...rest}
      data-provider={provider}
      className={cx("vdc-model-selector-logo", className)}
    >
      <span aria-hidden="true">{provider.charAt(0).toUpperCase()}</span>
    </span>
  );
}

/** Overlaps several provider marks, for a model served by more than one provider. */
export function ModelSelectorLogoGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-model-selector-logo-group", className)} />;
}

export function ModelSelectorName({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-model-selector-name", className)} />;
}
