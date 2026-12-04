import { BaseEdge, getBezierPath, type EdgeProps } from "@xyflow/react";

export type { EdgeProps };

/** A dashed edge for a link that is not confirmed yet. */
function Temporary({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  style,
}: EdgeProps) {
  const [path] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  return (
    <BaseEdge className="vdc-edge-temporary" path={path} markerEnd={markerEnd} style={style} />
  );
}

/** A solid edge with a dot at its middle that marks an active link. The dot is static. */
function Animated({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
  style,
}: EdgeProps) {
  const [path, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  return (
    <>
      <BaseEdge className="vdc-edge-animated" path={path} markerEnd={markerEnd} style={style} />
      <circle className="vdc-edge-dot" cx={labelX} cy={labelY} r={4} />
    </>
  );
}

export const Edge = { Temporary, Animated };
