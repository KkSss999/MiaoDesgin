import type { ComponentProps } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { GripVertical } from "lucide-react";
import { cx } from "../../cx";

export function ResizablePanelGroup({ className, ...rest }: ComponentProps<typeof Group>) {
  return <Group {...rest} className={cx("vdc-resizable", className)} />;
}

export function ResizablePanel(props: ComponentProps<typeof Panel>) {
  return <Panel {...props} />;
}

export type ResizableHandleProps = ComponentProps<typeof Separator> & {
  /** Show a grip so the handle is easy to find. */
  withHandle?: boolean;
};

export function ResizableHandle({
  withHandle,
  className,
  children,
  ...rest
}: ResizableHandleProps) {
  return (
    <Separator {...rest} className={cx("vdc-resizable-handle", className)}>
      {withHandle ? (
        <span className="vdc-resizable-grip vdc-solid-1">
          <GripVertical aria-hidden="true" />
        </span>
      ) : null}
      {children}
    </Separator>
  );
}
