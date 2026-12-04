import type { ComponentProps } from "react";
import { Select as S } from "radix-ui";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cx } from "../../cx";
import type { ControlSize } from "../Button";

export const Select = S.Root;
export const SelectGroup = S.Group;
export const SelectValue = S.Value;

export type SelectTriggerProps = ComponentProps<typeof S.Trigger> & {
  size?: ControlSize;
};

/** A sunken field that opens the list. Give it a name with a label or `aria-label`. */
export function SelectTrigger({ size = "md", className, children, ...rest }: SelectTriggerProps) {
  return (
    <S.Trigger {...rest} className={cx("vdc-select-trigger", className)} data-size={size}>
      {children}
      <S.Icon asChild>
        <ChevronDown aria-hidden="true" />
      </S.Icon>
    </S.Trigger>
  );
}

export type SelectContentProps = ComponentProps<typeof S.Content>;

export function SelectContent({
  className,
  children,
  position = "popper",
  sideOffset = 6,
  ...rest
}: SelectContentProps) {
  return (
    <S.Portal>
      <S.Content
        {...rest}
        position={position}
        sideOffset={sideOffset}
        className={cx("vdc-popover vdc-solid-3 vdc-select-content", className)}
      >
        <S.ScrollUpButton className="vdc-select-scroll">
          <ChevronUp aria-hidden="true" />
        </S.ScrollUpButton>
        <S.Viewport className="vdc-select-viewport">{children}</S.Viewport>
        <S.ScrollDownButton className="vdc-select-scroll">
          <ChevronDown aria-hidden="true" />
        </S.ScrollDownButton>
      </S.Content>
    </S.Portal>
  );
}

export function SelectLabel({ className, ...rest }: ComponentProps<typeof S.Label>) {
  return <S.Label {...rest} className={cx("vdc-select-label", className)} />;
}

export function SelectItem({ className, children, ...rest }: ComponentProps<typeof S.Item>) {
  return (
    <S.Item {...rest} className={cx("vdc-select-item", className)}>
      <S.ItemText>{children}</S.ItemText>
      <S.ItemIndicator className="vdc-select-indicator">
        <Check aria-hidden="true" />
      </S.ItemIndicator>
    </S.Item>
  );
}

export function SelectSeparator({ className, ...rest }: ComponentProps<typeof S.Separator>) {
  return <S.Separator {...rest} className={cx("vdc-select-separator", className)} />;
}
