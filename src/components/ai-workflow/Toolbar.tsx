import { NodeToolbar, Position, type NodeToolbarProps } from "@xyflow/react";
import { cx } from "../../cx";

export type ToolbarProps = NodeToolbarProps;

/** Actions attached to a node. Shows while the node is selected; place it inside the node. */
export function Toolbar({ className, position = Position.Bottom, ...rest }: ToolbarProps) {
  return (
    <NodeToolbar
      {...rest}
      position={position}
      className={cx("vdc-flow-toolbar vdc-solid-2", className)}
    />
  );
}
