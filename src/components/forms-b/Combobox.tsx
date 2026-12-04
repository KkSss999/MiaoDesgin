import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cx } from "../../cx";
import { Button, type ControlSize } from "../Button";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./Command";

export type ComboboxOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type ComboboxProps = {
  options: readonly ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shown on the trigger while nothing is picked. */
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  size?: ControlSize;
  disabled?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
};

/** A Select you can type into. The trigger is a button, the list is a Command in a Popover. */
export function Combobox({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No results.",
  size = "md",
  disabled,
  id,
  className,
  "aria-label": ariaLabel,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const current = options.find((option) => option.value === value);

  function pick(next: string) {
    setInner(next);
    onValueChange?.(next);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          size={size}
          disabled={disabled}
          className={cx("vdc-combobox-trigger", className)}
        >
          <span className="vdc-combobox-value" data-placeholder={current ? undefined : ""}>
            {current ? current.label : placeholder}
          </span>
          <ChevronsUpDown aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="vdc-combobox-content">
        <Command>
          <CommandInput placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  keywords={[option.label]}
                  disabled={option.disabled}
                  onSelect={() => pick(option.value)}
                >
                  {option.label}
                  <Check
                    aria-hidden="true"
                    className="vdc-command-check"
                    data-checked={option.value === value ? "" : undefined}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
