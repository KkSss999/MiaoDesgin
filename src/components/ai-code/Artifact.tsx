import type { ComponentProps, ComponentType, ReactNode } from "react";
import { X } from "lucide-react";
import { cx } from "../../cx";
import { IconButton, type IconButtonProps } from "../Button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";

/** A framed panel for generated content such as a document, a page or a snippet. */
export function Artifact({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-artifact vdc-solid-2", className)} />;
}

export function ArtifactHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-artifact-header", className)} />;
}

export function ArtifactTitle({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-artifact-title", className)} />;
}

export function ArtifactDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-artifact-description", className)} />;
}

export function ArtifactActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-artifact-actions", className)} />;
}

export type ArtifactActionProps = Omit<IconButtonProps, "label" | "children"> & {
  /** Tooltip text shown on hover and focus. */
  tooltip?: string;
  /** Name for screen readers. Falls back to `tooltip`. */
  label?: string;
  /** An icon component, such as one from lucide-react. */
  icon?: ComponentType<{ "aria-hidden"?: boolean | "true" | "false" }>;
  children?: ReactNode;
};

export function ArtifactAction({
  tooltip,
  label,
  icon: Icon,
  children,
  variant = "ghost",
  size = "sm",
  ...rest
}: ArtifactActionProps) {
  const name = label ?? tooltip ?? "Action";
  const button = (
    <IconButton {...rest} variant={variant} size={size} label={name} title={undefined}>
      {Icon ? <Icon aria-hidden="true" /> : children}
    </IconButton>
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}

export function ArtifactClose({
  children,
  size = "sm",
  variant = "ghost",
  ...rest
}: Omit<IconButtonProps, "label" | "children"> & { label?: string; children?: ReactNode }) {
  const { label = "Close", ...others } = rest;
  return (
    <IconButton {...others} label={label} size={size} variant={variant}>
      {children ?? <X aria-hidden="true" />}
    </IconButton>
  );
}

export function ArtifactContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-artifact-content", className)} />;
}
