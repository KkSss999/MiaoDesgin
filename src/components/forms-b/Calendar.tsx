import { DayPicker, type DayPickerProps } from "react-day-picker";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { cx } from "../../cx";

export type CalendarProps = DayPickerProps;

const base = {
  root: "vdc-calendar",
  months: "vdc-calendar-months",
  month: "vdc-calendar-month",
  nav: "vdc-calendar-nav",
  button_previous: "vdc-calendar-nav-button",
  button_next: "vdc-calendar-nav-button",
  month_caption: "vdc-calendar-caption",
  caption_label: "vdc-calendar-caption-label",
  dropdowns: "vdc-calendar-dropdowns",
  dropdown_root: "vdc-calendar-dropdown-root",
  dropdown: "vdc-calendar-dropdown",
  months_dropdown: "vdc-calendar-dropdown",
  years_dropdown: "vdc-calendar-dropdown",
  chevron: "vdc-calendar-chevron",
  month_grid: "vdc-calendar-grid",
  weekdays: "vdc-calendar-weekdays",
  weekday: "vdc-calendar-weekday",
  weeks: "vdc-calendar-weeks",
  week: "vdc-calendar-week",
  week_number_header: "vdc-calendar-week-number",
  week_number: "vdc-calendar-week-number",
  day: "vdc-calendar-day",
  day_button: "vdc-calendar-day-button",
  footer: "vdc-calendar-footer",
  selected: "vdc-calendar-selected",
  today: "vdc-calendar-today",
  outside: "vdc-calendar-outside",
  disabled: "vdc-calendar-disabled",
  hidden: "vdc-calendar-hidden",
  range_start: "vdc-calendar-range-start",
  range_middle: "vdc-calendar-range-middle",
  range_end: "vdc-calendar-range-end",
} as const;

type Orientation = "up" | "down" | "left" | "right";
const chevrons = {
  up: ChevronUp,
  down: ChevronDown,
  left: ChevronLeft,
  right: ChevronRight,
} as const;

function CalendarChevron({
  orientation = "left",
  className,
}: {
  orientation?: Orientation;
  className?: string;
}) {
  const Icon = chevrons[orientation];
  return <Icon aria-hidden="true" className={className} />;
}

/**
 * A month grid on react-day-picker. Pass `mode="single" | "multiple" | "range"` with `selected`
 * and `onSelect` as in its docs. Selected days are solid ink, never orange text.
 */
export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...rest
}: CalendarProps) {
  const merged: Record<string, string> = { ...base };
  for (const [key, extra] of Object.entries(classNames ?? {})) {
    merged[key] = cx(merged[key], extra);
  }
  return (
    <DayPicker
      {...rest}
      showOutsideDays={showOutsideDays}
      className={className}
      classNames={merged}
      components={{ Chevron: CalendarChevron, ...rest.components }}
    />
  );
}
