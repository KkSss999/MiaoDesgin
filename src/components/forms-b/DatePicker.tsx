import { useState } from "react";
import { Calendar as CalendarGlyph } from "lucide-react";
import type { Matcher } from "react-day-picker";
import { cx } from "../../cx";
import { Button, type ControlSize } from "../Button";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import { Calendar, type CalendarProps } from "./Calendar";

export type DatePickerProps = {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  /** Shown on the trigger while no date is picked. */
  placeholder?: string;
  /** Formats the date on the trigger. Defaults to a long US date such as "March 4, 2026". */
  formatDate?: (date: Date) => string;
  size?: ControlSize;
  disabled?: boolean;
  /** Days that cannot be picked. */
  disabledDays?: Matcher | Matcher[];
  /** `dropdown` adds month and year selects, useful for dates far in the past. */
  captionLayout?: CalendarProps["captionLayout"];
  startMonth?: Date;
  endMonth?: Date;
  id?: string;
  className?: string;
  "aria-label"?: string;
};

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

/** A trigger button that opens a Calendar in a Popover and closes when a day is picked. */
export function DatePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  formatDate = (date) => longDate.format(date),
  size = "md",
  disabled,
  disabledDays,
  captionLayout,
  startMonth,
  endMonth,
  id,
  className,
  "aria-label": ariaLabel,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;

  function pick(next: Date | undefined) {
    setInner(next);
    onValueChange?.(next);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          size={size}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="dialog"
          className={cx("vdc-date-picker-trigger", className)}
          icon={<CalendarGlyph aria-hidden="true" />}
        >
          <span data-placeholder={value ? undefined : ""}>
            {value ? formatDate(value) : placeholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="vdc-date-picker-content">
        <Calendar
          mode="single"
          selected={value}
          onSelect={pick}
          defaultMonth={value}
          disabled={disabledDays}
          captionLayout={captionLayout}
          startMonth={startMonth}
          endMonth={endMonth}
        />
      </PopoverContent>
    </Popover>
  );
}
