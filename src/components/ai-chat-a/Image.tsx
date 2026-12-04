import type { ComponentProps } from "react";
import { cx } from "../../cx";

/** The fields of an AI SDK generated image that VDC reads. */
export type GeneratedImage = {
  base64: string;
  uint8Array?: Uint8Array;
  mediaType: string;
};

export type ImageProps = Omit<ComponentProps<"img">, "src"> &
  GeneratedImage & {
    alt: string;
  };

/** An AI-generated image from its base64 data. */
export function Image({
  base64,
  uint8Array: _bytes,
  mediaType,
  alt,
  className,
  ...rest
}: ImageProps) {
  return (
    <img
      {...rest}
      src={`data:${mediaType};base64,${base64}`}
      alt={alt}
      className={cx("vdc-ai-image", className)}
    />
  );
}
