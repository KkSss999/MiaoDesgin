import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { cx } from "../../cx";
import { Button, type ButtonProps } from "../Button";
import { Spinner } from "../feedback/Spinner";

type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };

/** The slice of the Web Speech API this component uses. */
export type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onresult: ((event: RecognitionEvent) => void) | null;
};

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognition(): SpeechRecognitionCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

function canRecord() {
  return (
    typeof window !== "undefined" &&
    typeof MediaRecorder !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

export type SpeechInputProps = Omit<ButtonProps, "children" | "onClick"> & {
  /** Called with each final transcript. Interim results are ignored. */
  onTranscriptionChange?: (text: string) => void;
  /** Fallback for browsers without speech recognition: receives the recording, returns text. */
  onAudioRecorded?: (audio: Blob) => Promise<string>;
  /** BCP 47 language tag. Defaults to `en-US`. */
  lang?: string;
};

/**
 * A microphone toggle. It uses the Web Speech API where it exists, a MediaRecorder plus
 * `onAudioRecorded` where it does not, and shows a disabled button when neither is available.
 */
export function SpeechInput({
  onTranscriptionChange,
  onAudioRecorded,
  lang = "en-US",
  className,
  disabled,
  ...rest
}: SpeechInputProps) {
  const [mode] = useState<"speech" | "recorder" | "none">(() =>
    getRecognition() ? "speech" : onAudioRecorded && canRecord() ? "recorder" : "none",
  );
  const [state, setState] = useState<"idle" | "listening" | "processing">("idle");
  const recognition = useRef<SpeechRecognitionLike | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const onText = useRef(onTranscriptionChange);
  const onAudio = useRef(onAudioRecorded);

  useEffect(() => {
    onText.current = onTranscriptionChange;
    onAudio.current = onAudioRecorded;
  });

  useEffect(
    () => () => {
      recognition.current?.stop();
      if (recorder.current?.state === "recording") recorder.current.stop();
    },
    [],
  );

  function startSpeech() {
    const Ctor = getRecognition();
    if (!Ctor) return;
    const instance = new Ctor();
    instance.continuous = true;
    instance.interimResults = true;
    instance.lang = lang;
    instance.onstart = () => setState("listening");
    instance.onend = () => setState("idle");
    instance.onerror = () => setState("idle");
    instance.onresult = (event) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (result?.isFinal) text += result[0].transcript;
      }
      if (text) onText.current?.(text);
    };
    recognition.current = instance;
    instance.start();
  }

  async function startRecorder() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const instance = new MediaRecorder(stream);
      instance.ondataavailable = (event) => chunks.push(event.data);
      instance.onstop = async () => {
        for (const track of stream.getTracks()) track.stop();
        setState("processing");
        try {
          const text = await onAudio.current?.(new Blob(chunks, { type: instance.mimeType }));
          if (text) onText.current?.(text);
        } finally {
          setState("idle");
        }
      };
      recorder.current = instance;
      instance.start();
      setState("listening");
    } catch {
      setState("idle");
    }
  }

  function toggle() {
    if (state === "listening") {
      if (mode === "speech") recognition.current?.stop();
      else recorder.current?.stop();
      return;
    }
    if (mode === "speech") startSpeech();
    else if (mode === "recorder") void startRecorder();
  }

  const unsupported = mode === "none";
  const label = unsupported
    ? "Speech input is not supported in this browser"
    : state === "listening"
      ? "Stop listening"
      : state === "processing"
        ? "Processing speech"
        : "Start speech input";

  return (
    <Button
      variant={state === "listening" ? "primary" : "secondary"}
      aria-label={label}
      title={label}
      aria-pressed={state === "listening"}
      data-icon-only=""
      {...rest}
      disabled={disabled || unsupported || state === "processing"}
      data-state={unsupported ? "unsupported" : state}
      className={cx("vdc-speech-input", className)}
      onClick={toggle}
    >
      {state === "processing" ? (
        <Spinner size="sm" />
      ) : state === "listening" ? (
        <Square aria-hidden="true" />
      ) : (
        <Mic aria-hidden="true" />
      )}
    </Button>
  );
}
