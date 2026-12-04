import type { HTMLAttributes } from "react";
import { Handle, Position } from "@xyflow/react";
import { Card, type CardProps } from "../Card";
import { cx } from "../../cx";

export type NodeProps = CardProps & {
  /** Connection handles: the target sits on the left, the source on the right. */
  handles: { target: boolean; source: boolean };
};

/** A workflow node on a VDC card. Render it inside a React Flow custom node. */
export function Node({ handles, className, children, ...rest }: NodeProps) {
  return (
    <Card {...rest} className={cx("vdc-node", className)}>
      {handles.target ? <Handle position={Position.Left} type="target" /> : null}
      {handles.source ? <Handle position={Position.Right} type="source" /> : null}
      {children}
    </Card>
  );
}

export type NodeHeaderProps = HTMLAttributes<HTMLDivElement>;

export function NodeHeader({ className, ...rest }: NodeHeaderProps) {
  return <div {...rest} className={cx("vdc-node-header", className)} />;
}

export type NodeTitleProps = HTMLAttributes<HTMLHeadingElement>;

export function NodeTitle({ className, ...rest }: NodeTitleProps) {
  return <h3 {...rest} className={cx("vdc-node-title", className)} />;
}

export type NodeDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export function NodeDescription({ className, ...rest }: NodeDescriptionProps) {
  return <p {...rest} className={cx("vdc-node-description", className)} />;
}

export type NodeActionProps = HTMLAttributes<HTMLDivElement>;

/** Sits at the end of the header, for an icon button or a status. */
export function NodeAction({ className, ...rest }: NodeActionProps) {
  return <div {...rest} className={cx("vdc-node-action", className)} />;
}

export type NodeContentProps = HTMLAttributes<HTMLDivElement>;

export function NodeContent({ className, ...rest }: NodeContentProps) {
  return <div {...rest} className={cx("vdc-node-content", className)} />;
}

export type NodeFooterProps = HTMLAttributes<HTMLDivElement>;

export function NodeFooter({ className, ...rest }: NodeFooterProps) {
  return <div {...rest} className={cx("vdc-node-footer", className)} />;
}
