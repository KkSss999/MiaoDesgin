import type { ConnectionLineComponentProps } from "@xyflow/react";

export type ConnectionProps = Pick<ConnectionLineComponentProps, "fromX" | "fromY" | "toX" | "toY">;

/** The line drawn while a new edge is being dragged: a bezier curve ending in a dot. */
export function Connection({ fromX, fromY, toX, toY }: ConnectionProps) {
  const half = (toX - fromX) / 2;
  return (
    <g className="vdc-connection">
      <path
        className="vdc-connection-path"
        d={`M${fromX},${fromY} C ${fromX + half},${fromY} ${toX - half},${toY} ${toX},${toY}`}
        fill="none"
      />
      <circle className="vdc-connection-dot" cx={toX} cy={toY} r={4} />
    </g>
  );
}
