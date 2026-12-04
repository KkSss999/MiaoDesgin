import type { ComponentProps } from "react";
import { Tabs as T } from "radix-ui";
import { cx } from "../../cx";

export function Tabs({ className, ...rest }: ComponentProps<typeof T.Root>) {
  return <T.Root {...rest} className={cx("vdc-tabs", className)} />;
}

export type TabsListProps = ComponentProps<typeof T.List> & {
  /** `segmented` is a sunken track with a raised active tab; `line` is a flat row with an underline. */
  variant?: "segmented" | "line";
};

export function TabsList({ className, variant = "segmented", ...rest }: TabsListProps) {
  return <T.List {...rest} data-variant={variant} className={cx("vdc-tabs-list", className)} />;
}

export function TabsTrigger({ className, ...rest }: ComponentProps<typeof T.Trigger>) {
  return <T.Trigger {...rest} className={cx("vdc-tabs-trigger", className)} />;
}

export function TabsContent({ className, ...rest }: ComponentProps<typeof T.Content>) {
  return <T.Content {...rest} className={cx("vdc-tabs-content", className)} />;
}
