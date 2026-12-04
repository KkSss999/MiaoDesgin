import { useState } from "react";
import {
  AudioPlayer,
  AudioPlayerControlBar,
  AudioPlayerDurationDisplay,
  AudioPlayerElement,
  AudioPlayerMuteButton,
  AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton,
  AudioPlayerSeekForwardButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerVolumeRange,
  Button,
  MicSelector,
  MicSelectorContent,
  MicSelectorEmpty,
  MicSelectorInput,
  MicSelectorItem,
  MicSelectorLabel,
  MicSelectorList,
  MicSelectorTrigger,
  Persona,
  SpeechInput,
  Transcription,
  TranscriptionSegment,
  VoiceSelector,
  VoiceSelectorAccent,
  VoiceSelectorAge,
  VoiceSelectorAttributes,
  VoiceSelectorBullet,
  VoiceSelectorContent,
  VoiceSelectorDescription,
  VoiceSelectorEmpty,
  VoiceSelectorGender,
  VoiceSelectorGroup,
  VoiceSelectorInput,
  VoiceSelectorItem,
  VoiceSelectorList,
  VoiceSelectorName,
  VoiceSelectorSeparator,
  VoiceSelectorShortcut,
  VoiceSelectorTrigger,
} from "@vendlinc/vdc";
import type { AudioDevice, PersonaState, PersonaVariant } from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

/** Builds a three second two-note WAV in memory so the player has something to play. */
function makeWav(seconds = 3, rate = 8000) {
  const samples = seconds * rate;
  const buffer = new ArrayBuffer(44 + samples);
  const view = new DataView(buffer);
  const text = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) view.setUint8(offset + i, value.charCodeAt(i));
  };
  text(0, "RIFF");
  view.setUint32(4, 36 + samples, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  text(36, "data");
  view.setUint32(40, samples, true);
  for (let i = 0; i < samples; i += 1) {
    const t = i / rate;
    const freq = t < seconds / 2 ? 440 : 660;
    const fade = Math.min(1, (seconds - t) * 4, t * 40);
    view.setUint8(44 + i, 128 + Math.round(Math.sin(2 * Math.PI * freq * t) * 40 * fade));
  }
  let binary = "";
  for (const byte of new Uint8Array(buffer)) binary += String.fromCharCode(byte);
  return btoa(binary);
}

let wavCache: string | undefined;
function sampleAudio() {
  wavCache ??= makeWav();
  return { base64: wavCache, mediaType: "audio/wav" };
}

function AudioPlayerDemo() {
  return (
    <div className="w-full max-w-[34rem]">
      <AudioPlayer>
        <AudioPlayerElement data={sampleAudio()} />
        <AudioPlayerControlBar>
          <AudioPlayerPlayButton />
          <AudioPlayerSeekBackwardButton seekOffset={1} />
          <AudioPlayerSeekForwardButton seekOffset={1} />
          <AudioPlayerTimeDisplay />
          <AudioPlayerTimeRange />
          <AudioPlayerDurationDisplay />
          <AudioPlayerMuteButton />
          <AudioPlayerVolumeRange />
        </AudioPlayerControlBar>
      </AudioPlayer>
    </div>
  );
}

function AudioPlayerCompactDemo() {
  return (
    <div className="w-full max-w-[22rem]">
      <AudioPlayer>
        <AudioPlayerElement data={sampleAudio()} />
        <AudioPlayerControlBar>
          <AudioPlayerPlayButton />
          <AudioPlayerTimeRange />
          <AudioPlayerDurationDisplay />
        </AudioPlayerControlBar>
      </AudioPlayer>
    </div>
  );
}

const sampleMics: AudioDevice[] = [
  { deviceId: "default", label: "Default microphone" },
  { deviceId: "built-in", label: "MacBook Pro Microphone (05AC:8104)" },
  { deviceId: "usb", label: "Scarlett Solo USB (1235:8211)" },
  { deviceId: "bt", label: "AirPods Pro" },
];

function MicSelectorDemo() {
  const [value, setValue] = useState("built-in");
  return (
    <div className="grid gap-3">
      <MicSelector devices={sampleMics} value={value} onValueChange={setValue}>
        <MicSelectorTrigger />
        <MicSelectorContent>
          <MicSelectorInput />
          <MicSelectorList>
            {(devices) => (
              <>
                <MicSelectorEmpty />
                {devices.map((device) => (
                  <MicSelectorItem key={device.deviceId} value={device.deviceId}>
                    <MicSelectorLabel device={device} />
                  </MicSelectorItem>
                ))}
              </>
            )}
          </MicSelectorList>
        </MicSelectorContent>
      </MicSelector>
      <span className="text-[length:var(--text-sm)] text-[color:var(--ink-2)]">
        Selected device id: {value}
      </span>
    </div>
  );
}

function MicSelectorLiveDemo() {
  return (
    <MicSelector>
      <MicSelectorTrigger />
      <MicSelectorContent>
        <MicSelectorInput />
        <MicSelectorList>
          {(devices) => (
            <>
              <MicSelectorEmpty />
              {devices.map((device) => (
                <MicSelectorItem key={device.deviceId} value={device.deviceId}>
                  <MicSelectorLabel device={device} />
                </MicSelectorItem>
              ))}
            </>
          )}
        </MicSelectorList>
      </MicSelectorContent>
    </MicSelector>
  );
}

const personaStates: PersonaState[] = ["idle", "listening", "thinking", "speaking", "asleep"];
const personaVariants: PersonaVariant[] = ["obsidian", "mana", "opal", "halo", "glint", "command"];

function PersonaStatesDemo() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {personaStates.map((state) => (
        <figure key={state} className="m-0 grid justify-items-center gap-2">
          <Persona state={state} />
          <figcaption className="text-[length:var(--text-sm)] text-[color:var(--ink-2)]">
            {state}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function PersonaVariantsDemo() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      {personaVariants.map((variant) => (
        <figure key={variant} className="m-0 grid justify-items-center gap-2">
          <Persona
            variant={variant}
            state="listening"
            style={{ ["--persona-size" as string]: "5rem" }}
          />
          <figcaption className="text-[length:var(--text-sm)] text-[color:var(--ink-2)]">
            {variant}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function PersonaControlledDemo() {
  const [state, setState] = useState<PersonaState>("idle");
  return (
    <div className="grid justify-items-center gap-4">
      <Persona state={state} />
      <div className="flex flex-wrap justify-center gap-2">
        {personaStates.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={item === state ? "primary" : "secondary"}
            aria-pressed={item === state}
            onClick={() => setState(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}

function SpeechInputDemo() {
  const [lines, setLines] = useState<string[]>([]);
  return (
    <div className="grid w-full max-w-[26rem] gap-3">
      <div className="flex items-center gap-3">
        <SpeechInput onTranscriptionChange={(text) => setLines((prev) => [...prev, text.trim()])} />
        <span className="text-[length:var(--text-sm)] text-[color:var(--ink-2)]">
          Click, then speak. A browser without speech recognition shows the button disabled.
        </span>
      </div>
      <p className="m-0 min-h-[3rem] rounded-[var(--radius-2)] bg-[var(--bg-2)] p-[var(--space-3)] text-[length:var(--text-md)]">
        {lines.length > 0 ? lines.join(" ") : "Transcript appears here."}
      </p>
    </div>
  );
}

function SpeechInputStatesDemo() {
  return (
    <div className="flex items-center gap-3">
      <SpeechInput size="sm" />
      <SpeechInput />
      <SpeechInput size="lg" />
      <SpeechInput disabled />
    </div>
  );
}

const transcript = [
  { text: "Welcome back.", startSecond: 0, endSecond: 1.4 },
  {
    text: "Today we are looking at how voice agents handle interruptions.",
    startSecond: 1.4,
    endSecond: 5,
  },
  { text: "", startSecond: 5, endSecond: 5.5 },
  {
    text: "The key is to stop speaking the moment the caller does.",
    startSecond: 5.5,
    endSecond: 9.2,
  },
  { text: "Then listen, think, and answer.", startSecond: 9.2, endSecond: 12 },
];

function TranscriptionDemo() {
  const [time, setTime] = useState(6);
  return (
    <div className="grid w-full max-w-[34rem] gap-4">
      <Transcription segments={transcript} currentTime={time} onSeek={setTime}>
        {(segment, index) => <TranscriptionSegment key={index} segment={segment} index={index} />}
      </Transcription>
      <label className="grid gap-1 text-[length:var(--text-sm)] text-[color:var(--ink-2)]">
        Playback position: {time.toFixed(1)}s
        <input
          type="range"
          min={0}
          max={12}
          step={0.1}
          value={time}
          onChange={(event) => setTime(Number(event.target.value))}
        />
      </label>
    </div>
  );
}

function TranscriptionReadOnlyDemo() {
  return (
    <div className="w-full max-w-[34rem]">
      <Transcription segments={transcript} currentTime={3}>
        {(segment, index) => <TranscriptionSegment key={index} segment={segment} index={index} />}
      </Transcription>
    </div>
  );
}

const voices = [
  {
    id: "ada",
    name: "Ada",
    description: "Warm and steady",
    gender: "female",
    accent: "british",
    age: "30s",
  },
  {
    id: "marcus",
    name: "Marcus",
    description: "Deep, newsreader tone",
    gender: "male",
    accent: "american",
    age: "40s",
  },
  {
    id: "priya",
    name: "Priya",
    description: "Bright and quick",
    gender: "female",
    accent: "indian",
    age: "20s",
  },
  {
    id: "liam",
    name: "Liam",
    description: "Relaxed, conversational",
    gender: "male",
    accent: "irish",
    age: "30s",
  },
  {
    id: "noor",
    name: "Noor",
    description: "Calm narrator",
    gender: "non-binary",
    accent: "canadian",
    age: "30s",
  },
  {
    id: "mei",
    name: "Mei",
    description: "Clear and precise",
    gender: "female",
    accent: "chinese",
    age: "20s",
  },
] as const;

function VoiceSelectorDemo() {
  const [value, setValue] = useState<string | undefined>("ada");
  const current = voices.find((voice) => voice.id === value);
  return (
    <VoiceSelector value={value} onValueChange={setValue}>
      <VoiceSelectorTrigger asChild>
        <Button>{current ? `Voice: ${current.name}` : "Choose a voice"}</Button>
      </VoiceSelectorTrigger>
      <VoiceSelectorContent>
        <VoiceSelectorInput />
        <VoiceSelectorList>
          <VoiceSelectorEmpty />
          <VoiceSelectorGroup heading="Female">
            {voices
              .filter((voice) => voice.gender === "female")
              .map((voice) => (
                <VoiceSelectorItem
                  key={voice.id}
                  value={voice.id}
                  keywords={[voice.name, voice.accent]}
                >
                  <VoiceSelectorName>{voice.name}</VoiceSelectorName>
                  <VoiceSelectorDescription>{voice.description}</VoiceSelectorDescription>
                  <VoiceSelectorAttributes>
                    <VoiceSelectorAccent value={voice.accent} />
                    <VoiceSelectorBullet />
                    <VoiceSelectorAge>{voice.age}</VoiceSelectorAge>
                  </VoiceSelectorAttributes>
                </VoiceSelectorItem>
              ))}
          </VoiceSelectorGroup>
          <VoiceSelectorSeparator />
          <VoiceSelectorGroup heading="Male and non-binary">
            {voices
              .filter((voice) => voice.gender !== "female")
              .map((voice) => (
                <VoiceSelectorItem
                  key={voice.id}
                  value={voice.id}
                  keywords={[voice.name, voice.accent]}
                >
                  <VoiceSelectorName>{voice.name}</VoiceSelectorName>
                  <VoiceSelectorDescription>{voice.description}</VoiceSelectorDescription>
                  <VoiceSelectorAttributes>
                    <VoiceSelectorGender value={voice.gender} />
                    <VoiceSelectorAccent value={voice.accent} />
                    <VoiceSelectorShortcut>{voice.age}</VoiceSelectorShortcut>
                  </VoiceSelectorAttributes>
                </VoiceSelectorItem>
              ))}
          </VoiceSelectorGroup>
        </VoiceSelectorList>
      </VoiceSelectorContent>
    </VoiceSelector>
  );
}

const group = "AI Elements: Voice";

export const aiVoiceDocs: Doc[] = [
  {
    id: "audio-player",
    group,
    title: "Audio Player",
    intro:
      "A native audio element with VDC controls. AudioPlayer holds the playback state; the control parts read it and drive the element, so you can place only the ones you need.",
    sections: [
      {
        id: "full",
        title: "Full controls",
        note: "The sample is a three second WAV built in the browser from a base64 string.",
        demo: <AudioPlayerDemo />,
        code: `import {
  AudioPlayer, AudioPlayerElement, AudioPlayerControlBar, AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton, AudioPlayerSeekForwardButton, AudioPlayerTimeDisplay,
  AudioPlayerTimeRange, AudioPlayerDurationDisplay, AudioPlayerMuteButton,
  AudioPlayerVolumeRange,
} from "@vendlinc/vdc";

<AudioPlayer>
  <AudioPlayerElement data={{ base64, mediaType: "audio/wav" }} />
  <AudioPlayerControlBar>
    <AudioPlayerPlayButton />
    <AudioPlayerSeekBackwardButton seekOffset={10} />
    <AudioPlayerSeekForwardButton seekOffset={10} />
    <AudioPlayerTimeDisplay />
    <AudioPlayerTimeRange />
    <AudioPlayerDurationDisplay />
    <AudioPlayerMuteButton />
    <AudioPlayerVolumeRange />
  </AudioPlayerControlBar>
</AudioPlayer>`,
      },
      {
        id: "compact",
        title: "Compact",
        demo: <AudioPlayerCompactDemo />,
        code: `<AudioPlayer>
  <AudioPlayerElement src="/voice-note.mp3" />
  <AudioPlayerControlBar>
    <AudioPlayerPlayButton />
    <AudioPlayerTimeRange />
    <AudioPlayerDurationDisplay />
  </AudioPlayerControlBar>
</AudioPlayer>`,
      },
    ],
    props: [
      { name: "AudioPlayerElement src", type: "string", note: "URL of the audio file." },
      {
        name: "AudioPlayerElement data",
        type: "{ base64: string; mediaType: string }",
        note: "Generated speech as base64. Ignored when src is set.",
      },
      {
        name: "AudioPlayerSeekBackwardButton seekOffset",
        type: "number",
        fallback: "10",
        note: "Seconds to jump back.",
      },
      {
        name: "AudioPlayerSeekForwardButton seekOffset",
        type: "number",
        fallback: "10",
        note: "Seconds to jump forward.",
      },
      {
        name: "AudioPlayerTimeRange / AudioPlayerVolumeRange",
        type: "Slider props",
        note: "Value and change handlers are managed by the player; other Slider props pass through.",
      },
      {
        name: "…native",
        type: "native element props",
        note: "Every other part spreads the props of its element or Button.",
      },
    ],
  },
  {
    id: "mic-selector",
    group,
    title: "Mic Selector",
    intro:
      "Pick an audio input. It lists devices with navigator.mediaDevices.enumerateDevices, asks for microphone access once when opened so labels are readable, and follows devicechange. Without the API it shows a sample list.",
    sections: [
      {
        id: "basic",
        title: "Controlled with sample devices",
        note: "The devices prop skips the permission request. Hardware ids such as (05AC:8104) are muted.",
        demo: <MicSelectorDemo />,
        code: `import {
  MicSelector, MicSelectorTrigger, MicSelectorContent, MicSelectorInput,
  MicSelectorList, MicSelectorEmpty, MicSelectorItem, MicSelectorLabel,
} from "@vendlinc/vdc";

<MicSelector value={value} onValueChange={setValue}>
  <MicSelectorTrigger />
  <MicSelectorContent>
    <MicSelectorInput />
    <MicSelectorList>
      {(devices) => (
        <>
          <MicSelectorEmpty />
          {devices.map((device) => (
            <MicSelectorItem key={device.deviceId} value={device.deviceId}>
              <MicSelectorLabel device={device} />
            </MicSelectorItem>
          ))}
        </>
      )}
    </MicSelectorList>
  </MicSelectorContent>
</MicSelector>`,
      },
      {
        id: "live",
        title: "Real devices",
        note: "Opening the list asks the browser for microphone access.",
        demo: <MicSelectorLiveDemo />,
      },
    ],
    props: [
      {
        name: "MicSelector value / onValueChange",
        type: "string / (deviceId: string) => void",
        note: "Controlled device id. Use defaultValue for uncontrolled.",
      },
      {
        name: "MicSelector devices",
        type: "AudioDevice[]",
        note: "Replaces the live list and skips the permission request.",
      },
      {
        name: "MicSelector open / onOpenChange",
        type: "boolean / (open: boolean) => void",
        note: "Popover state.",
      },
      {
        name: "MicSelectorContent popoverOptions",
        type: "PopoverContent props",
        note: "Passed to the popover surface; other props go to Command.",
      },
      {
        name: "MicSelectorList children",
        type: "(devices: AudioDevice[]) => ReactNode",
        note: "Render prop that receives the device list.",
      },
      {
        name: "MicSelectorEmpty children",
        type: "ReactNode",
        fallback: "No microphone found.",
        note: "Shown when search matches nothing.",
      },
      { name: "MicSelectorItem value", type: "string", note: "The device id." },
      { name: "MicSelectorLabel device", type: "AudioDevice", note: "Device whose name is shown." },
      {
        name: "useAudioDevices()",
        type: "{ devices, loading, error, hasPermission, loadDevices }",
        note: "The hook behind the list.",
      },
    ],
  },
  {
    id: "persona",
    group,
    title: "Persona",
    intro:
      "A still orb that shows what a voice assistant is doing. Each state has its own ring: idle is quiet, listening and speaking use the orange ring, thinking is dashed, asleep is dimmed. Animation comes later.",
    sections: [
      {
        id: "states",
        title: "States",
        demo: <PersonaStatesDemo />,
        code: `import { Persona } from "@vendlinc/vdc";

<Persona state="listening" />`,
      },
      {
        id: "variants",
        title: "Variants",
        note: "Size is set with the --persona-size custom property.",
        demo: <PersonaVariantsDemo />,
        code: `<Persona variant="opal" state="idle" style={{ "--persona-size": "5rem" }} />`,
      },
      {
        id: "controlled",
        title: "Driven by state",
        demo: <PersonaControlledDemo />,
      },
    ],
    props: [
      {
        name: "state",
        type: '"idle" | "listening" | "thinking" | "speaking" | "asleep"',
        fallback: "idle",
        note: "Conversation state. Also read by screen readers.",
      },
      {
        name: "variant",
        type: '"obsidian" | "mana" | "opal" | "halo" | "glint" | "command"',
        fallback: "obsidian",
        note: "Core material.",
      },
      { name: "…div", type: "div props", note: "Spread on the root." },
    ],
  },
  {
    id: "speech-input",
    group,
    title: "Speech Input",
    intro:
      "A microphone toggle. It uses the Web Speech API where available and reports only final transcripts. Without it, a MediaRecorder recording goes to onAudioRecorded; with neither, the button is disabled and says why.",
    sections: [
      {
        id: "basic",
        title: "Dictation",
        demo: <SpeechInputDemo />,
        code: `import { SpeechInput } from "@vendlinc/vdc";

<SpeechInput
  lang="en-US"
  onTranscriptionChange={(text) => setDraft((prev) => prev + text)}
  onAudioRecorded={async (blob) => (await transcribe(blob)).text}
/>`,
      },
      {
        id: "sizes",
        title: "Sizes and disabled",
        demo: <SpeechInputStatesDemo />,
      },
    ],
    props: [
      {
        name: "onTranscriptionChange",
        type: "(text: string) => void",
        note: "Called with each final transcript.",
      },
      {
        name: "onAudioRecorded",
        type: "(audio: Blob) => Promise<string>",
        note: "Fallback transcriber for browsers without speech recognition.",
      },
      { name: "lang", type: "string", fallback: "en-US", note: "BCP 47 language tag." },
      {
        name: "…Button",
        type: "Button props",
        note: "size, variant and the rest go to the button.",
      },
    ],
  },
  {
    id: "transcription",
    group,
    title: "Transcription",
    intro:
      "A transcript made of timed segments. The segment that contains currentTime is highlighted, earlier ones are dimmed, and with onSeek each segment is a button that jumps to its start. Empty segments are skipped.",
    sections: [
      {
        id: "seek",
        title: "Click to seek",
        demo: <TranscriptionDemo />,
        code: `import { Transcription, TranscriptionSegment } from "@vendlinc/vdc";

<Transcription segments={segments} currentTime={time} onSeek={setTime}>
  {(segment, index) => (
    <TranscriptionSegment key={index} segment={segment} index={index} />
  )}
</Transcription>`,
      },
      {
        id: "read-only",
        title: "Read only",
        note: "Without onSeek the segments are not interactive.",
        demo: <TranscriptionReadOnlyDemo />,
      },
    ],
    props: [
      {
        name: "Transcription segments",
        type: "{ text, startSecond, endSecond }[]",
        note: "Times in seconds.",
      },
      {
        name: "Transcription currentTime",
        type: "number",
        fallback: "0",
        note: "Playback position in seconds.",
      },
      {
        name: "Transcription onSeek",
        type: "(time: number) => void",
        note: "Receives the start of the clicked segment.",
      },
      {
        name: "Transcription children",
        type: "(segment, index) => ReactNode",
        note: "Render prop, usually a TranscriptionSegment.",
      },
      {
        name: "TranscriptionSegment segment / index",
        type: "segment object / number",
        note: "The segment and its position.",
      },
    ],
  },
  {
    id: "voice-selector",
    group,
    title: "Voice Selector",
    intro:
      "A dialog with a searchable voice list. Items take a name, a description and attribute badges for gender, accent (with flag) and age. Search matches the item value and keywords.",
    sections: [
      {
        id: "basic",
        title: "Grouped voices",
        demo: <VoiceSelectorDemo />,
        code: `import {
  VoiceSelector, VoiceSelectorTrigger, VoiceSelectorContent, VoiceSelectorInput,
  VoiceSelectorList, VoiceSelectorEmpty, VoiceSelectorGroup, VoiceSelectorItem,
  VoiceSelectorName, VoiceSelectorDescription, VoiceSelectorAttributes,
  VoiceSelectorAccent, VoiceSelectorGender, VoiceSelectorBullet, VoiceSelectorAge,
} from "@vendlinc/vdc";

<VoiceSelector value={voice} onValueChange={setVoice}>
  <VoiceSelectorTrigger asChild><Button>Choose a voice</Button></VoiceSelectorTrigger>
  <VoiceSelectorContent>
    <VoiceSelectorInput />
    <VoiceSelectorList>
      <VoiceSelectorEmpty />
      <VoiceSelectorGroup heading="Female">
        <VoiceSelectorItem value="ada" keywords={["Ada", "british"]}>
          <VoiceSelectorName>Ada</VoiceSelectorName>
          <VoiceSelectorDescription>Warm and steady</VoiceSelectorDescription>
          <VoiceSelectorAttributes>
            <VoiceSelectorAccent value="british" />
            <VoiceSelectorBullet />
            <VoiceSelectorAge>30s</VoiceSelectorAge>
          </VoiceSelectorAttributes>
        </VoiceSelectorItem>
      </VoiceSelectorGroup>
    </VoiceSelectorList>
  </VoiceSelectorContent>
</VoiceSelector>`,
      },
    ],
    props: [
      {
        name: "VoiceSelector value / onValueChange",
        type: "string / (value: string | undefined) => void",
        note: "Controlled voice id. Use defaultValue for uncontrolled.",
      },
      {
        name: "VoiceSelector open / onOpenChange",
        type: "boolean / (open: boolean) => void",
        note: "Dialog state.",
      },
      {
        name: "VoiceSelectorContent title",
        type: "ReactNode",
        fallback: "Voice Selector",
        note: "Dialog title for screen readers; not shown.",
      },
      {
        name: "VoiceSelectorInput placeholder",
        type: "string",
        fallback: "Search voices…",
        note: "Search field placeholder.",
      },
      { name: "VoiceSelectorGroup heading", type: "string", note: "Group label." },
      {
        name: "VoiceSelectorItem value / onSelect",
        type: "string / (value: string) => void",
        note: "Voice id and selection handler.",
      },
      {
        name: "VoiceSelectorGender value",
        type: "VoiceGender",
        note: "male, female, transgender, androgyne, non-binary or intersex.",
      },
      {
        name: "VoiceSelectorAccent value",
        type: "VoiceAccent",
        note: "One of 30 known accents with a flag, or any custom string.",
      },
      {
        name: "VoiceSelectorDialog",
        type: "Dialog props + title",
        note: "Dialog and list in one part, for a controlled picker with no trigger.",
      },
    ],
  },
];
