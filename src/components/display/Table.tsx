import type { ComponentProps } from "react";
import { cx } from "../../cx";

/** The scroll wrapper and the table. Wide tables scroll sideways inside the wrapper. */
export function Table({ className, ...rest }: ComponentProps<"table">) {
  return (
    <div className="vdc-table-wrap">
      <table {...rest} className={cx("vdc-table", className)} />
    </div>
  );
}

export function TableHeader({ className, ...rest }: ComponentProps<"thead">) {
  return <thead {...rest} className={cx("vdc-table-header", className)} />;
}

export function TableBody({ className, ...rest }: ComponentProps<"tbody">) {
  return <tbody {...rest} className={cx("vdc-table-body", className)} />;
}

export function TableFooter({ className, ...rest }: ComponentProps<"tfoot">) {
  return <tfoot {...rest} className={cx("vdc-table-footer", className)} />;
}

/** Set `data-state="selected"` on a row to mark it selected. */
export function TableRow({ className, ...rest }: ComponentProps<"tr">) {
  return <tr {...rest} className={cx("vdc-table-row", className)} />;
}

export function TableHead({ className, ...rest }: ComponentProps<"th">) {
  return <th {...rest} className={cx("vdc-table-head", className)} />;
}

export function TableCell({ className, ...rest }: ComponentProps<"td">) {
  return <td {...rest} className={cx("vdc-table-cell", className)} />;
}

export function TableCaption({ className, ...rest }: ComponentProps<"caption">) {
  return <caption {...rest} className={cx("vdc-table-caption", className)} />;
}
