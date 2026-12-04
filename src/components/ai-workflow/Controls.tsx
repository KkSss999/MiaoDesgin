import type { ReactNode } from "react";
import { useReactFlow, type FitViewOptions } from "@xyflow/react";
import { Maximize, Minus, Plus } from "lucide-react";
import { IconButton } from "../Button";
import { Panel, type PanelProps } from "./Panel";
import { cx } from "../../cx";

export type ControlsProps = Omit<PanelProps, "children"> & {
  /** Show the zoom in and zoom out buttons. Defaults to true. */
  showZoom?: boolean;
  /** Show the fit view button. Defaults to true. */
  showFitView?: boolean;
  fitViewOptions?: FitViewOptions;
  /** Extra buttons after the built-in ones. */
  children?: ReactNode;
};

/** Zoom and fit-view buttons for the canvas, built on VDC icon buttons. */
export function Controls({
  showZoom = true,
  showFitView = true,
  fitViewOptions,
  position = "bottom-left",
  className,
  children,
  ...rest
}: ControlsProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  return (
    <Panel
      {...rest}
      position={position}
      role="group"
      aria-label="Canvas controls"
      className={cx("vdc-flow-controls", className)}
    >
      {showZoom ? (
        <>
          <IconButton label="Zoom in" variant="ghost" size="sm" onClick={() => void zoomIn()}>
            <Plus aria-hidden="true" />
          </IconButton>
          <IconButton label="Zoom out" variant="ghost" size="sm" onClick={() => void zoomOut()}>
            <Minus aria-hidden="true" />
          </IconButton>
        </>
      ) : null}
      {showFitView ? (
        <IconButton
          label="Fit view"
          variant="ghost"
          size="sm"
          onClick={() => void fitView(fitViewOptions)}
        >
          <Maximize aria-hidden="true" />
        </IconButton>
      ) : null}
      {children}
    </Panel>
  );
}
