import { createContext, use, type ComponentProps, type ReactNode } from "react";
import { cx } from "../../cx";

/** One timed piece of a transcript. Times are in seconds. */
export type TranscriptionSegmentData = {
  text: string;
  startSecond: number;
  endSecond: number;
};

type TranscriptionState = {
  currentTime: number;
  onSeek?: (time: number) => void;
};

const TranscriptionContext = createContext<TranscriptionState | null>(null);

export type TranscriptionProps = Omit<ComponentProps<"div">, "children"> & {
  segments: TranscriptionSegmentData[];
  /** Playback position in seconds. The segment that contains it is highlighted. */
  currentTime?: number;
  /** Makes segments clickable. Receives the start of the clicked segment. */
  onSeek?: (time: number) => void;
  children: (segment: TranscriptionSegmentData, index: number) => ReactNode;
};

/** A transcript that highlights the segment being played. Empty segments are skipped. */
export function Transcription({
  segments,
  currentTime = 0,
  onSeek,
  className,
  children,
  ...rest
}: TranscriptionProps) {
  return (
    <TranscriptionContext value={{ currentTime, onSeek }}>
      <div {...rest} className={cx("vdc-transcription", className)}>
        {segments.map((segment, index) =>
          segment.text.trim() === "" ? null : children(segment, index),
        )}
      </div>
    </TranscriptionContext>
  );
}

export type TranscriptionSegmentProps = Omit<ComponentProps<"button">, "children"> & {
  segment: TranscriptionSegmentData;
  index: number;
};

export function TranscriptionSegment({
  segment,
  index,
  className,
  onClick,
  disabled,
  ...rest
}: TranscriptionSegmentProps) {
  const ctx = use(TranscriptionContext);
  if (!ctx) throw new Error("TranscriptionSegment must sit inside <Transcription>.");
  const { currentTime, onSeek } = ctx;
  const status =
    currentTime >= segment.startSecond && currentTime < segment.endSecond
      ? "active"
      : currentTime >= segment.endSecond
        ? "past"
        : "upcoming";
  return (
    <button
      type="button"
      {...rest}
      data-index={index}
      data-status={status}
      aria-current={status === "active" ? "true" : undefined}
      disabled={disabled ?? !onSeek}
      className={cx("vdc-transcription-segment", className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onSeek?.(segment.startSecond);
      }}
    >
      {segment.text}
    </button>
  );
}
