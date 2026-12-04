import {
  createContext,
  use,
  useId,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Legend, ResponsiveContainer, Tooltip } from "recharts";
import { cx } from "../../cx";

/** One series: a label, an optional icon and an optional CSS color (default: the next `--chart-n`). */
export type ChartConfig = Record<
  string,
  { label?: ReactNode; icon?: React.ComponentType; color?: string }
>;

const ChartContext = createContext<{ config: ChartConfig } | null>(null);

function useChart() {
  const context = use(ChartContext);
  if (!context) throw new Error("Chart parts must be used inside <ChartContainer>.");
  return context;
}

export type ChartContainerProps = ComponentProps<"div"> & {
  config: ChartConfig;
  /** A single Recharts chart element. */
  children: ComponentProps<typeof ResponsiveContainer>["children"];
};

/**
 * Wraps a Recharts chart. Each config key becomes a CSS variable `--color-<key>`, so series use
 * `fill="var(--color-desktop)"`. Defaults come from `--chart-1..5` in display.css.
 */
export function ChartContainer({
  config,
  className,
  style,
  children,
  ...rest
}: ChartContainerProps) {
  const id = useId();
  const colors: Record<string, string> = {};
  Object.entries(config).forEach(([key, item], index) => {
    colors[`--color-${key}`] = item.color ?? `var(--chart-${(index % 5) + 1})`;
  });
  return (
    <ChartContext value={{ config }}>
      <div
        {...rest}
        data-chart={id}
        className={cx("vdc-chart", className)}
        style={{ ...colors, ...style } as CSSProperties}
      >
        <ResponsiveContainer initialDimension={{ width: 480, height: 270 }}>
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext>
  );
}

export const ChartTooltip = Tooltip;
export const ChartLegend = Legend;

type PayloadItem = {
  dataKey?: string | number;
  name?: string | number;
  value?: string | number | readonly (string | number)[];
  color?: string;
  payload?: Record<string, unknown>;
};

function itemConfig(config: ChartConfig, item: PayloadItem, nameKey?: string) {
  const key = String(nameKey ?? item.name ?? item.dataKey ?? "value");
  const fromPayload =
    item.payload && typeof item.payload[key] === "string" ? String(item.payload[key]) : key;
  return config[fromPayload] ?? config[key];
}

export type ChartTooltipContentProps = {
  active?: boolean;
  payload?: readonly PayloadItem[];
  label?: ReactNode;
  className?: string;
  hideLabel?: boolean;
  hideIndicator?: boolean;
  indicator?: "dot" | "line";
  /** Read the series name from this key of each data row. */
  nameKey?: string;
  labelFormatter?: (label: ReactNode, payload: readonly PayloadItem[]) => ReactNode;
};

/** The tooltip body. Pass it as `<ChartTooltip content={<ChartTooltipContent />} />`. */
export function ChartTooltipContent({
  active,
  payload,
  label,
  className,
  hideLabel,
  hideIndicator,
  indicator = "dot",
  nameKey,
  labelFormatter,
}: ChartTooltipContentProps) {
  const { config } = useChart();
  if (!active || !payload?.length) return null;
  const heading = labelFormatter ? labelFormatter(label, payload) : label;
  return (
    <div className={cx("vdc-chart-tooltip vdc-solid-3", className)}>
      {hideLabel || heading == null ? null : (
        <div className="vdc-chart-tooltip-label">{heading}</div>
      )}
      <div className="vdc-chart-tooltip-rows">
        {payload.map((item, index) => {
          const entry = itemConfig(config, item, nameKey);
          const color = item.color ?? "var(--ink-2)";
          return (
            <div key={`${item.dataKey ?? index}`} className="vdc-chart-tooltip-row">
              {entry?.icon ? (
                <entry.icon />
              ) : hideIndicator ? null : (
                <span
                  className="vdc-chart-indicator"
                  data-indicator={indicator}
                  style={{ "--indicator": color } as CSSProperties}
                />
              )}
              <span className="vdc-chart-tooltip-name">{entry?.label ?? item.name}</span>
              <span className="vdc-chart-tooltip-value vdc-num">
                {typeof item.value === "number" ? item.value.toLocaleString() : String(item.value)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export type ChartLegendContentProps = {
  payload?: readonly PayloadItem[];
  className?: string;
  hideIcon?: boolean;
  verticalAlign?: "top" | "middle" | "bottom";
  nameKey?: string;
};

/** The legend body. Pass it as `<ChartLegend content={<ChartLegendContent />} />`. */
export function ChartLegendContent({
  payload,
  className,
  hideIcon,
  verticalAlign = "bottom",
  nameKey,
}: ChartLegendContentProps) {
  const { config } = useChart();
  if (!payload?.length) return null;
  return (
    <div className={cx("vdc-chart-legend", className)} data-align={verticalAlign}>
      {payload.map((item, index) => {
        const entry = itemConfig(config, item, nameKey);
        return (
          <div key={`${item.dataKey ?? index}`} className="vdc-chart-legend-item">
            {entry?.icon && !hideIcon ? (
              <entry.icon />
            ) : (
              <span
                className="vdc-chart-indicator"
                data-indicator="dot"
                style={{ "--indicator": item.color ?? "var(--ink-2)" } as CSSProperties}
              />
            )}
            {entry?.label ?? item.name}
          </div>
        );
      })}
    </div>
  );
}
