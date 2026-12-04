import type { ComponentProps } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cx } from "../../cx";

export function Pagination({ className, ...rest }: ComponentProps<"nav">) {
  return <nav aria-label="Pagination" {...rest} className={cx("vdc-pagination", className)} />;
}

export function PaginationContent({ className, ...rest }: ComponentProps<"ul">) {
  return <ul {...rest} className={cx("vdc-pagination-content", className)} />;
}

export function PaginationItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}

export type PaginationLinkProps = ComponentProps<"a"> & {
  /** Marks the current page. */
  isActive?: boolean;
};

export function PaginationLink({ className, isActive, ...rest }: PaginationLinkProps) {
  return (
    <a
      {...rest}
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "" : undefined}
      className={cx("vdc-pagination-link", className)}
    />
  );
}

export function PaginationPrevious({ className, ...rest }: ComponentProps<"a">) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      {...rest}
      className={cx("vdc-pagination-step", className)}
    >
      <ChevronLeft aria-hidden="true" className="vdc-pagination-arrow" />
      <span>Previous</span>
    </PaginationLink>
  );
}

export function PaginationNext({ className, ...rest }: ComponentProps<"a">) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      {...rest}
      className={cx("vdc-pagination-step", className)}
    >
      <span>Next</span>
      <ChevronRight aria-hidden="true" className="vdc-pagination-arrow" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span aria-hidden="true" {...rest} className={cx("vdc-pagination-ellipsis", className)}>
      <MoreHorizontal />
      <span className="vdc-sr-only">More pages</span>
    </span>
  );
}
