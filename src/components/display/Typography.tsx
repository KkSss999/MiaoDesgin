import type { ComponentProps } from "react";
import { cx } from "../../cx";

/** Styles bare h1-h4, p, blockquote, ul, ol and code inside it. For rich text you do not mark up. */
export function Typography({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-prose", className)} />;
}

export function TypographyH1({ className, ...rest }: ComponentProps<"h1">) {
  return <h1 {...rest} className={cx("vdc-h1", className)} />;
}

export function TypographyH2({ className, ...rest }: ComponentProps<"h2">) {
  return <h2 {...rest} className={cx("vdc-h2", className)} />;
}

export function TypographyH3({ className, ...rest }: ComponentProps<"h3">) {
  return <h3 {...rest} className={cx("vdc-h3", className)} />;
}

export function TypographyH4({ className, ...rest }: ComponentProps<"h4">) {
  return <h4 {...rest} className={cx("vdc-h4", className)} />;
}

export function TypographyP({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-p", className)} />;
}

export function TypographyBlockquote({ className, ...rest }: ComponentProps<"blockquote">) {
  return <blockquote {...rest} className={cx("vdc-blockquote", className)} />;
}

export function TypographyList({ className, ...rest }: ComponentProps<"ul">) {
  return <ul {...rest} className={cx("vdc-list", className)} />;
}

export function TypographyInlineCode({ className, ...rest }: ComponentProps<"code">) {
  return <code {...rest} className={cx("vdc-inline-code", className)} />;
}

export function TypographyLead({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-lead", className)} />;
}

export function TypographyLarge({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-large", className)} />;
}

export function TypographySmall({ className, ...rest }: ComponentProps<"small">) {
  return <small {...rest} className={cx("vdc-small", className)} />;
}

export function TypographyMuted({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-muted", className)} />;
}
