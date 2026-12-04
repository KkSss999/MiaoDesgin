import type { ComponentProps } from "react";
import { Accordion as A } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";

/** `type="single"` opens one item at a time, `type="multiple"` lets several stay open. */
export function Accordion({ className, ...rest }: ComponentProps<typeof A.Root>) {
  return <A.Root {...rest} className={cx("vdc-accordion", className)} />;
}

export function AccordionItem({ className, ...rest }: ComponentProps<typeof A.Item>) {
  return <A.Item {...rest} className={cx("vdc-accordion-item", className)} />;
}

export function AccordionTrigger({
  className,
  children,
  ...rest
}: ComponentProps<typeof A.Trigger>) {
  return (
    <A.Header className="vdc-accordion-header">
      <A.Trigger {...rest} className={cx("vdc-accordion-trigger", className)}>
        {children}
        <ChevronDown className="vdc-accordion-chevron" aria-hidden="true" />
      </A.Trigger>
    </A.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...rest
}: ComponentProps<typeof A.Content>) {
  return (
    <A.Content {...rest} className="vdc-accordion-content">
      <div className={cx("vdc-accordion-body", className)}>{children}</div>
    </A.Content>
  );
}
