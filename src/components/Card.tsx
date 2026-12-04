import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";

export type CardLevel = 1 | 2 | 3;

type CardContent = {
  /** Raised level; 2 is a card resting on the page. */
  level?: CardLevel;
  /** Use the glass material instead of solid. Opt-in, for small floating surfaces only. */
  glass?: boolean;
};

export type CardProps = HTMLAttributes<HTMLDivElement> & CardContent;

function material({ level = 2, glass }: CardContent) {
  return glass ? "vdc-glass" : `vdc-solid-${level}`;
}

export function Card({ level, glass, className, ...rest }: CardProps) {
  return <div {...rest} className={cx("vdc-card", material({ level, glass }), className)} />;
}

export type CardButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & CardContent;

/** A whole card that acts as one control, such as opening an item. */
export function CardButton({ level, glass, className, type = "button", ...rest }: CardButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={cx("vdc-card", material({ level, glass }), className)}
    />
  );
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <span className="vdc-card-title">{children}</span>;
}

export function CardBody({ children }: { children: ReactNode }) {
  return <span className="vdc-card-body">{children}</span>;
}

export function CardMeta({ children }: { children: ReactNode }) {
  return <span className="vdc-card-meta">{children}</span>;
}
