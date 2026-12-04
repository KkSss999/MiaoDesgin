import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cx } from "../../cx";

export function Breadcrumb({
  "aria-label": label = "Breadcrumb",
  className,
  ...rest
}: ComponentProps<"nav">) {
  return <nav {...rest} aria-label={label} className={cx("vdc-breadcrumb", className)} />;
}

export function BreadcrumbList({ className, ...rest }: ComponentProps<"ol">) {
  return <ol {...rest} className={cx("vdc-breadcrumb-list", className)} />;
}

export function BreadcrumbItem({ className, ...rest }: ComponentProps<"li">) {
  return <li {...rest} className={cx("vdc-breadcrumb-item", className)} />;
}

export type BreadcrumbLinkProps = ComponentProps<"a"> & {
  /** Render the child element (a router link, say) instead of an `<a>`. */
  asChild?: boolean;
};

export function BreadcrumbLink({ asChild, className, ...rest }: BreadcrumbLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  return <Comp {...rest} className={cx("vdc-breadcrumb-link", className)} />;
}

/** The current page: not a link, announced as the current location. */
export function BreadcrumbPage({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      {...rest}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cx("vdc-breadcrumb-page", className)}
    />
  );
}

export function BreadcrumbSeparator({ className, children, ...rest }: ComponentProps<"li">) {
  return (
    <li
      {...rest}
      role="presentation"
      aria-hidden="true"
      className={cx("vdc-breadcrumb-separator", className)}
    >
      {children ?? <ChevronRight />}
    </li>
  );
}

export function BreadcrumbEllipsis({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span
      {...rest}
      role="presentation"
      aria-hidden="true"
      className={cx("vdc-breadcrumb-ellipsis", className)}
    >
      <MoreHorizontal />
      <span className="vdc-sr-only">More</span>
    </span>
  );
}
