import {
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type RefObject,
} from "react";
import { Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";
import { cx } from "../../cx";
import { Button } from "../Button";
import { Slider } from "../forms-a/Slider";

/** Audio as base64, the shape the AI SDK speech result carries. */
export type AudioPlayerData = { base64: string; mediaType: string };

type PlaybackState = {
  playing: boolean;
  currentTime: number;
  duration: number;
  muted: boolean;
  volume: number;
};

type AudioPlayerState = PlaybackState & {
  audioRef: RefObject<HTMLAudioElement | null>;
  patch: (next: Partial<PlaybackState>) => void;
};

const AudioPlayerContext = createContext<AudioPlayerState | null>(null);

function useAudioPlayer() {
  const ctx = use(AudioPlayerContext);
  if (!ctx) throw new Error("Audio player parts must sit inside <AudioPlayer>.");
  return ctx;
}

/** Formats seconds as `m:ss`. */
export function formatAudioTime(seconds: number) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export type AudioPlayerProps = ComponentProps<"div">;

/** Owns the playback state. Put an `AudioPlayerElement` and the controls inside it. */
export function AudioPlayer({ className, ...rest }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [state, setState] = useState<PlaybackState>({
    playing: false,
    currentTime: 0,
    duration: 0,
    muted: false,
    volume: 1,
  });
  const patch = useCallback((next: Partial<PlaybackState>) => {
    setState((prev) => ({ ...prev, ...next }));
  }, []);
  const value = useMemo(() => ({ audioRef, patch, ...state }), [patch, state]);
  return (
    <AudioPlayerContext value={value}>
      <div
        role="group"
        aria-label="Audio player"
        {...rest}
        className={cx("vdc-audio-player", className)}
      />
    </AudioPlayerContext>
  );
}

export type AudioPlayerElementProps = Omit<ComponentProps<"audio">, "src"> & {
  /** URL of the audio, for remote files. */
  src?: string;
  /** Base64 audio, for generated speech. Ignored when `src` is set. */
  data?: AudioPlayerData;
};

/** The hidden native `<audio>` the controls drive. */
export function AudioPlayerElement({
  src,
  data,
  ref,
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate,
  onDurationChange,
  onLoadedMetadata,
  onVolumeChange,
  ...rest
}: AudioPlayerElementProps) {
  const { audioRef, patch } = useAudioPlayer();
  const source = src ?? (data ? `data:${data.mediaType};base64,${data.base64}` : undefined);

  function sync(el: HTMLAudioElement) {
    patch({
      currentTime: el.currentTime,
      duration: Number.isFinite(el.duration) ? el.duration : 0,
      muted: el.muted,
      volume: el.volume,
    });
  }

  return (
    <audio
      preload="metadata"
      {...rest}
      ref={(node) => {
        audioRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      src={source}
      onPlay={(event) => {
        patch({ playing: true });
        onPlay?.(event);
      }}
      onPause={(event) => {
        patch({ playing: false });
        onPause?.(event);
      }}
      onEnded={(event) => {
        patch({ playing: false });
        onEnded?.(event);
      }}
      onTimeUpdate={(event) => {
        sync(event.currentTarget);
        onTimeUpdate?.(event);
      }}
      onDurationChange={(event) => {
        sync(event.currentTarget);
        onDurationChange?.(event);
      }}
      onLoadedMetadata={(event) => {
        sync(event.currentTarget);
        onLoadedMetadata?.(event);
      }}
      onVolumeChange={(event) => {
        sync(event.currentTarget);
        onVolumeChange?.(event);
      }}
    />
  );
}

export function AudioPlayerControlBar({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-audio-player-bar", className)} />;
}

export type AudioPlayerButtonProps = Omit<ComponentProps<typeof Button>, "children">;

export function AudioPlayerPlayButton({ onClick, ...rest }: AudioPlayerButtonProps) {
  const { audioRef, playing } = useAudioPlayer();
  return (
    <Button
      variant="primary"
      size="sm"
      aria-label={playing ? "Pause" : "Play"}
      data-icon-only=""
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        const el = audioRef.current;
        if (!el || event.defaultPrevented) return;
        if (el.paused) void el.play().catch(() => {});
        else el.pause();
      }}
    >
      {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
    </Button>
  );
}

export type AudioPlayerSeekButtonProps = AudioPlayerButtonProps & {
  /** Seconds to jump. Defaults to 10. */
  seekOffset?: number;
};

function useSeek(offset: number) {
  const { audioRef } = useAudioPlayer();
  return () => {
    const el = audioRef.current;
    if (!el) return;
    const end = Number.isFinite(el.duration) ? el.duration : Infinity;
    el.currentTime = Math.min(Math.max(el.currentTime + offset, 0), end);
  };
}

export function AudioPlayerSeekBackwardButton({
  seekOffset = 10,
  onClick,
  ...rest
}: AudioPlayerSeekButtonProps) {
  const seek = useSeek(-seekOffset);
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`Back ${seekOffset} seconds`}
      data-icon-only=""
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) seek();
      }}
    >
      <RotateCcw aria-hidden="true" />
    </Button>
  );
}

export function AudioPlayerSeekForwardButton({
  seekOffset = 10,
  onClick,
  ...rest
}: AudioPlayerSeekButtonProps) {
  const seek = useSeek(seekOffset);
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`Forward ${seekOffset} seconds`}
      data-icon-only=""
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) seek();
      }}
    >
      <RotateCw aria-hidden="true" />
    </Button>
  );
}

export function AudioPlayerTimeDisplay({ className, ...rest }: ComponentProps<"span">) {
  const { currentTime } = useAudioPlayer();
  return (
    <span {...rest} className={cx("vdc-audio-player-time", className)}>
      {formatAudioTime(currentTime)}
    </span>
  );
}

export function AudioPlayerDurationDisplay({ className, ...rest }: ComponentProps<"span">) {
  const { duration } = useAudioPlayer();
  return (
    <span {...rest} className={cx("vdc-audio-player-time", className)}>
      {formatAudioTime(duration)}
    </span>
  );
}

export type AudioPlayerRangeProps = Omit<
  ComponentProps<typeof Slider>,
  "value" | "defaultValue" | "onValueChange"
>;

/** The seek bar. */
export function AudioPlayerTimeRange({ className, ...rest }: AudioPlayerRangeProps) {
  const { audioRef, currentTime, duration } = useAudioPlayer();
  return (
    <Slider
      aria-label="Seek"
      step={0.1}
      disabled={duration <= 0}
      {...rest}
      className={cx("vdc-audio-player-range", className)}
      min={0}
      max={duration > 0 ? duration : 1}
      value={[Math.min(currentTime, duration > 0 ? duration : 0)]}
      onValueChange={([next]) => {
        const el = audioRef.current;
        if (el && next !== undefined) el.currentTime = next;
      }}
    />
  );
}

export function AudioPlayerMuteButton({ onClick, ...rest }: AudioPlayerButtonProps) {
  const { audioRef, muted, volume } = useAudioPlayer();
  const silent = muted || volume === 0;
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={silent ? "Unmute" : "Mute"}
      aria-pressed={silent}
      data-icon-only=""
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        const el = audioRef.current;
        if (el && !event.defaultPrevented) el.muted = !el.muted;
      }}
    >
      {silent ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
    </Button>
  );
}

export function AudioPlayerVolumeRange({ className, ...rest }: AudioPlayerRangeProps) {
  const { audioRef, volume, muted } = useAudioPlayer();
  return (
    <Slider
      aria-label="Volume"
      step={0.01}
      {...rest}
      className={cx("vdc-audio-player-volume", className)}
      min={0}
      max={1}
      value={[muted ? 0 : volume]}
      onValueChange={([next]) => {
        const el = audioRef.current;
        if (!el || next === undefined) return;
        el.volume = next;
        el.muted = next === 0;
      }}
    />
  );
}
