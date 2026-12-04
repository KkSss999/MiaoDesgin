import type { ReactNode } from "react";
import { Background, ReactFlow, type ReactFlowProps } from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { cx } from "../../cx";

export type CanvasProps = ReactFlowProps & {
  children?: ReactNode;
};

/**
 * A React Flow canvas with the defaults an AI workflow wants: scroll pans, dragging selects,
 * double-click does not zoom, Backspace and Delete remove the selection. The parent must have
 * an explicit height.
 */
export function Canvas({ children, className, ...rest }: CanvasProps) {
  return (
    <ReactFlow
      deleteKeyCode={["Backspace", "Delete"]}
      fitView
      panOnDrag={false}
      panOnScroll
      selectionOnDrag
      zoomOnDoubleClick={false}
      {...rest}
      className={cx("vdc-canvas", className)}
    >
      <Background bgColor="var(--bg-2)" gap={20} size={1.5} />
      {children}
    </ReactFlow>
  );
}
