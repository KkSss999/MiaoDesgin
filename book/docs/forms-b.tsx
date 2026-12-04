import { useState } from "react";
import { Calendar as CalendarIcon, Settings, Smile, User } from "lucide-react";
import type { DateRange } from "react-day-picker";
import {
  Calendar,
  Combobox,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  DatePicker,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "svelte", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
] as const;

function SelectDemo() {
  return (
    <div className="grid w-full max-w-[16rem] gap-3">
      <Select defaultValue="week">
        <SelectTrigger aria-label="Range">
          <SelectValue placeholder="Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Range</SelectLabel>
            <SelectItem value="day">Today</SelectItem>
            <SelectItem value="week">This week</SelectItem>
            <SelectItem value="month">This month</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectItem value="custom" disabled>
            Custom (soon)
          </SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger aria-label="Fruit" size="sm">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="pear">Pear</SelectItem>
          <SelectItem value="plum">Plum</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger aria-label="Disabled">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">A</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function ComboboxDemo() {
  const [value, setValue] = useState("");
  return (
    <div className="w-full max-w-[16rem]">
      <Combobox
        aria-label="Framework"
        options={frameworks}
        value={value}
        onValueChange={setValue}
        placeholder="Select framework…"
        searchPlaceholder="Search framework…"
      />
    </div>
  );
}

function CommandDemo() {
  return (
    <Command className="vdc-solid-3 w-full max-w-[22rem]" label="Command menu">
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon aria-hidden="true" />
            Calendar
          </CommandItem>
          <CommandItem>
            <Smile aria-hidden="true" />
            Search emoji
          </CommandItem>
          <CommandItem disabled>Calculator</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <User aria-hidden="true" />
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings aria-hidden="true" />
            Settings
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function CalendarSingleDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <Calendar
      className="vdc-solid-2 rounded-[var(--radius-3)]"
      mode="single"
      selected={date}
      onSelect={setDate}
    />
  );
}

function CalendarRangeDemo() {
  const [range, setRange] = useState<DateRange | undefined>();
  return (
    <Calendar
      className="vdc-solid-2 rounded-[var(--radius-3)]"
      mode="range"
      numberOfMonths={2}
      selected={range}
      onSelect={setRange}
    />
  );
}

function CalendarDropdownDemo() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <Calendar
      className="vdc-solid-2 rounded-[var(--radius-3)]"
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2032, 11)}
      selected={date}
      onSelect={setDate}
    />
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>();
  return <DatePicker aria-label="Due date" value={date} onValueChange={setDate} />;
}

function DatePickerFormatDemo() {
  return (
    <DatePicker
      aria-label="Start date"
      placeholder="Start date"
      size="sm"
      formatDate={(d: Date) => d.toISOString().slice(0, 10)}
      disabledDays={(d) => d.getDay() === 0 || d.getDay() === 6}
    />
  );
}

export const formsBDocs: Doc[] = [
  {
    id: "select",
    group: "Form & Input",
    title: "Select",
    intro:
      "Pick one value from a list. Built on Radix Select, so type-ahead, arrow keys and screen reader roles work out of the box. The trigger is a sunken field; the list is a level 3 surface and the selected row carries an ink checkmark.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <SelectDemo />,
        code: `import {
  Select, SelectContent, SelectGroup, SelectItem,
  SelectLabel, SelectSeparator, SelectTrigger, SelectValue,
} from "@vendlinc/vdc";

<Select defaultValue="week">
  <SelectTrigger aria-label="Range">
    <SelectValue placeholder="Range" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Range</SelectLabel>
      <SelectItem value="day">Today</SelectItem>
      <SelectItem value="week">This week</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectItem value="custom" disabled>Custom (soon)</SelectItem>
  </SelectContent>
</Select>`,
      },
    ],
    props: [
      {
        name: "Select value / onValueChange",
        type: "string / (value: string) => void",
        note: "Controlled. Use defaultValue for uncontrolled.",
      },
      { name: "Select disabled", type: "boolean", note: "Disables the whole select." },
      {
        name: "SelectTrigger size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Height 32, 40 or 46px at 1080p.",
      },
      {
        name: "SelectValue placeholder",
        type: "ReactNode",
        note: "Shown while nothing is selected.",
      },
      {
        name: "SelectItem value",
        type: "string",
        note: "Required. Also accepts disabled.",
      },
      {
        name: "…radix",
        type: "Radix Select props",
        note: "Everything else goes to the matching Radix part.",
      },
    ],
  },
  {
    id: "combobox",
    group: "Form & Input",
    title: "Combobox",
    intro:
      "A select you can search. A Popover holds a Command list; the trigger announces itself as a combobox.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <ComboboxDemo />,
        code: `import { Combobox } from "@vendlinc/vdc";

<Combobox
  aria-label="Framework"
  options={[
    { value: "next", label: "Next.js" },
    { value: "svelte", label: "SvelteKit" },
  ]}
  value={value}
  onValueChange={setValue}
  placeholder="Select framework…"
/>`,
      },
    ],
    props: [
      {
        name: "options",
        type: "{ value, label, disabled? }[]",
        note: "The choices. Search matches the label.",
      },
      {
        name: "value / onValueChange",
        type: "string / (value: string) => void",
        note: "Controlled. defaultValue for uncontrolled.",
      },
      {
        name: "placeholder",
        type: "string",
        fallback: "Select…",
        note: "Trigger text when empty.",
      },
      {
        name: "searchPlaceholder",
        type: "string",
        fallback: "Search…",
        note: "Placeholder and accessible name of the search field.",
      },
      {
        name: "emptyText",
        type: "string",
        fallback: "No results.",
        note: "Shown when the search matches nothing.",
      },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: "md", note: "Trigger size." },
      { name: "disabled", type: "boolean", note: "Disables the trigger." },
    ],
  },
  {
    id: "command",
    group: "Form & Input",
    title: "Command",
    intro:
      "A filterable list with arrow-key navigation, built on cmdk. Use it for menus, palettes and as the body of a Combobox. Add vdc-solid-3 when it stands alone; inside a Popover the Popover is the surface.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <CommandDemo />,
        code: `import {
  Command, CommandEmpty, CommandGroup, CommandInput,
  CommandItem, CommandList, CommandSeparator, CommandShortcut,
} from "@vendlinc/vdc";

<Command className="vdc-solid-3" label="Command menu">
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Settings">
      <CommandItem>
        <User /> Profile <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
  </CommandList>
</Command>`,
      },
    ],
    props: [
      {
        name: "Command label",
        type: "string",
        note: "Names the list for screen readers.",
      },
      {
        name: "Command filter",
        type: "(value, search, keywords?) => number",
        note: "Custom ranking. Return 0 to hide an item.",
      },
      {
        name: "CommandItem onSelect",
        type: "(value: string) => void",
        note: "Fires on click and Enter.",
      },
      {
        name: "CommandGroup heading",
        type: "ReactNode",
        note: "The group's label.",
      },
      {
        name: "CommandShortcut",
        type: "span",
        note: "A key hint pushed to the end of the row.",
      },
    ],
  },
  {
    id: "calendar",
    group: "Form & Input",
    title: "Calendar",
    intro:
      "A month grid on react-day-picker. Selected days use the solid ink key, today sits on --bg-3, and a range fills the days between its ends with --bg-3. Dates are plain Date objects.",
    sections: [
      {
        id: "single",
        title: "Single date",
        stage: "inset",
        demo: <CalendarSingleDemo />,
        code: `import { Calendar } from "@vendlinc/vdc";

const [date, setDate] = useState<Date | undefined>(new Date());

<Calendar mode="single" selected={date} onSelect={setDate} />`,
      },
      {
        id: "range",
        title: "Range, two months",
        stage: "inset",
        demo: <CalendarRangeDemo />,
        code: `<Calendar mode="range" numberOfMonths={2} selected={range} onSelect={setRange} />`,
      },
      {
        id: "dropdown",
        title: "Month and year dropdowns",
        stage: "inset",
        demo: <CalendarDropdownDemo />,
        code: `<Calendar
  mode="single"
  captionLayout="dropdown"
  startMonth={new Date(2020, 0)}
  endMonth={new Date(2032, 11)}
  selected={date}
  onSelect={setDate}
/>`,
      },
    ],
    props: [
      {
        name: "mode",
        type: '"single" | "multiple" | "range"',
        note: "Selection mode. Without it the grid only displays.",
      },
      {
        name: "selected / onSelect",
        type: "Date | Date[] | DateRange / (value) => void",
        note: "Controlled; the type follows mode.",
      },
      {
        name: "numberOfMonths",
        type: "number",
        fallback: "1",
        note: "Months shown side by side.",
      },
      {
        name: "captionLayout",
        type: '"label" | "dropdown" | "dropdown-months" | "dropdown-years"',
        fallback: "label",
        note: "Dropdowns need startMonth and endMonth.",
      },
      {
        name: "showOutsideDays",
        type: "boolean",
        fallback: "true",
        note: "Show days of neighbouring months, dimmed.",
      },
      {
        name: "disabled",
        type: "Matcher | Matcher[]",
        note: "Days that cannot be picked.",
      },
      {
        name: "…DayPicker",
        type: "DayPickerProps",
        note: "Everything else, such as locale, weekStartsOn and showWeekNumber.",
      },
    ],
  },
  {
    id: "date-picker",
    group: "Form & Input",
    title: "Date Picker",
    intro:
      "A trigger Button that opens a single-date Calendar in a Popover. Picking a day closes it. There is no built-in input parsing; pair it with an Input when people need to type a date.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <DatePickerDemo />,
        code: `import { DatePicker } from "@vendlinc/vdc";

<DatePicker aria-label="Due date" value={date} onValueChange={setDate} />`,
      },
      {
        id: "format",
        title: "Format and disabled days",
        demo: <DatePickerFormatDemo />,
        code: `<DatePicker
  size="sm"
  placeholder="Start date"
  formatDate={(d) => d.toISOString().slice(0, 10)}
  disabledDays={(d) => d.getDay() === 0 || d.getDay() === 6}
/>`,
      },
    ],
    props: [
      {
        name: "value / onValueChange",
        type: "Date | undefined / (date) => void",
        note: "Controlled. defaultValue for uncontrolled.",
      },
      {
        name: "placeholder",
        type: "string",
        fallback: "Pick a date",
        note: "Trigger text when empty.",
      },
      {
        name: "formatDate",
        type: "(date: Date) => string",
        fallback: "long locale date",
        note: "Trigger text for the chosen date.",
      },
      {
        name: "disabledDays",
        type: "Date | Date[] | (date) => boolean",
        note: "Days that cannot be picked.",
      },
      { name: "size", type: '"sm" | "md" | "lg"', fallback: "md", note: "Trigger size." },
      { name: "disabled", type: "boolean", note: "Disables the trigger." },
    ],
  },
];
