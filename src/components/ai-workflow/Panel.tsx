import { Panel as FlowPanel, type PanelProps as FlowPanelProps } from "@xyflow/react";
import { cx } from "../../cx";

export type PanelProps = FlowPanelProps;

/** A raised surface pinned to a corner or edge of the canvas. */
export function Panel({ className, ...rest }: PanelProps) {
  return <FlowPanel {...rest} className={cx("vdc-flow-panel vdc-solid-2", className)} />;
}
