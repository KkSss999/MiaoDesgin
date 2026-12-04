import { createContext, use, useState, type ComponentProps, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cx } from "../../cx";
import { Badge } from "../feedback/Badge";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "../forms-b/Command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../overlay/Dialog";

export type VoiceGender =
  | "male"
  | "female"
  | "transgender"
  | "androgyne"
  | "non-binary"
  | "intersex";

/** A known accent, or any custom string. */
export type VoiceAccent =
  | "american"
  | "british"
  | "australian"
  | "canadian"
  | "irish"
  | "scottish"
  | "indian"
  | "south-african"
  | "new-zealand"
  | "spanish"
  | "french"
  | "german"
  | "italian"
  | "portuguese"
  | "brazilian"
  | "mexican"
  | "argentinian"
  | "japanese"
  | "chinese"
  | "korean"
  | "russian"
  | "arabic"
  | "dutch"
  | "swedish"
  | "norwegian"
  | "danish"
  | "finnish"
  | "polish"
  | "turkish"
  | "greek"
  | (string & {});

const flags: Record<string, string> = {
  american: "🇺🇸",
  british: "🇬🇧",
  australian: "🇦🇺",
  canadian: "🇨🇦",
  irish: "🇮🇪",
  scottish: "🏴",
  indian: "🇮🇳",
  "south-african": "🇿🇦",
  "new-zealand": "🇳🇿",
  spanish: "🇪🇸",
  french: "🇫🇷",
  german: "🇩🇪",
  italian: "🇮🇹",
  portuguese: "🇵🇹",
  brazilian: "🇧🇷",
  mexican: "🇲🇽",
  argentinian: "🇦🇷",
  japanese: "🇯🇵",
  chinese: "🇨🇳",
  korean: "🇰🇷",
  russian: "🇷🇺",
  arabic: "🇸🇦",
  dutch: "🇳🇱",
  swedish: "🇸🇪",
  norwegian: "🇳🇴",
  danish: "🇩🇰",
  finnish: "🇫🇮",
  polish: "🇵🇱",
  turkish: "🇹🇷",
  greek: "🇬🇷",
};

const genderSymbols: Record<VoiceGender, string> = {
  male: "♂",
  female: "♀",
  transgender: "⚧",
  androgyne: "⚪",
  "non-binary": "⚧",
  intersex: "⚥",
};

function titleCase(value: string) {
  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

type VoiceSelectorState = {
  value: string | undefined;
  select: (value: string) => void;
};

const VoiceSelectorContext = createContext<VoiceSelectorState | null>(null);

function useVoiceSelector() {
  const ctx = use(VoiceSelectorContext);
  if (!ctx) throw new Error("Voice selector parts must sit inside <VoiceSelector>.");
  return ctx;
}

export type VoiceSelectorProps = ComponentProps<typeof Dialog> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
};

export function VoiceSelector({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...rest
}: VoiceSelectorProps) {
  const [inner, setInner] = useState(defaultValue);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const value = valueProp ?? inner;
  const open = openProp ?? innerOpen;
  const state: VoiceSelectorState = {
    value,
    select: (next) => {
      setInner(next);
      onValueChange?.(next);
      setInnerOpen(false);
      onOpenChange?.(false);
    },
  };
  return (
    <VoiceSelectorContext value={state}>
      <Dialog
        {...rest}
        open={open}
        onOpenChange={(next) => {
          setInnerOpen(next);
          onOpenChange?.(next);
        }}
      />
    </VoiceSelectorContext>
  );
}

export const VoiceSelectorTrigger = DialogTrigger;

export type VoiceSelectorContentProps = Omit<ComponentProps<typeof DialogContent>, "title"> & {
  /** Dialog title for screen readers. Defaults to "Voice Selector". */
  title?: ReactNode;
};

/** A modal holding the command list. The title is read aloud but not shown. */
export function VoiceSelectorContent({
  title = "Voice Selector",
  className,
  children,
  ...rest
}: VoiceSelectorContentProps) {
  return (
    <DialogContent
      showCloseButton={false}
      {...rest}
      className={cx("vdc-voice-selector-content", className)}
    >
      <DialogTitle className="vdc-voice-selector-title">{title}</DialogTitle>
      <DialogDescription className="vdc-voice-selector-title">Choose a voice.</DialogDescription>
      <Command>{children}</Command>
    </DialogContent>
  );
}

/** The dialog and its command list in one part, for a controlled picker with no trigger. */
export function VoiceSelectorDialog({
  title,
  children,
  ...rest
}: ComponentProps<typeof Dialog> & { title?: ReactNode }) {
  return (
    <Dialog {...rest}>
      <VoiceSelectorContent title={title}>{children}</VoiceSelectorContent>
    </Dialog>
  );
}

export function VoiceSelectorInput({
  placeholder = "Search voices…",
  ...rest
}: ComponentProps<typeof CommandInput>) {
  return <CommandInput placeholder={placeholder} aria-label="Search voices" {...rest} />;
}

export function VoiceSelectorList(props: ComponentProps<typeof CommandList>) {
  return <CommandList {...props} />;
}

export function VoiceSelectorEmpty({
  children = "No voices found.",
  ...rest
}: ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty {...rest}>{children}</CommandEmpty>;
}

export function VoiceSelectorGroup(props: ComponentProps<typeof CommandGroup>) {
  return <CommandGroup {...props} />;
}

export function VoiceSelectorSeparator(props: ComponentProps<typeof CommandSeparator>) {
  return <CommandSeparator {...props} />;
}

export type VoiceSelectorItemProps = ComponentProps<typeof CommandItem>;

export function VoiceSelectorItem({
  value,
  onSelect,
  className,
  children,
  ...rest
}: VoiceSelectorItemProps) {
  const ctx = useVoiceSelector();
  return (
    <CommandItem
      {...rest}
      value={value}
      className={cx("vdc-voice-selector-item", className)}
      onSelect={(next) => {
        onSelect?.(next);
        ctx.select(next);
      }}
    >
      {children}
      <Check
        aria-hidden="true"
        className="vdc-command-check"
        data-checked={value !== undefined && value === ctx.value ? "" : undefined}
      />
    </CommandItem>
  );
}

export function VoiceSelectorShortcut(props: ComponentProps<typeof CommandShortcut>) {
  return <CommandShortcut {...props} />;
}

export function VoiceSelectorName({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-voice-selector-name", className)} />;
}

export function VoiceSelectorDescription({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-voice-selector-description", className)} />;
}

export function VoiceSelectorAttributes({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-voice-selector-attributes", className)} />;
}

export function VoiceSelectorBullet({ className, ...rest }: ComponentProps<"span">) {
  return (
    <span {...rest} aria-hidden="true" className={cx("vdc-voice-selector-bullet", className)}>
      •
    </span>
  );
}

export function VoiceSelectorGender({
  value,
  children,
  className,
  ...rest
}: ComponentProps<"span"> & { value?: VoiceGender }) {
  return (
    <Badge variant="outline" {...rest} className={cx("vdc-voice-selector-gender", className)}>
      {children ?? (
        <>
          {value ? <span aria-hidden="true">{genderSymbols[value]}</span> : null}
          {value ? titleCase(value) : null}
        </>
      )}
    </Badge>
  );
}

export function VoiceSelectorAccent({
  value,
  children,
  className,
  ...rest
}: ComponentProps<"span"> & { value?: VoiceAccent }) {
  return (
    <Badge variant="outline" {...rest} className={cx("vdc-voice-selector-accent", className)}>
      {children ?? (
        <>
          {value ? <span aria-hidden="true">{flags[value] ?? "🌐"}</span> : null}
          {value ? titleCase(value) : null}
        </>
      )}
    </Badge>
  );
}

export function VoiceSelectorAge({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-voice-selector-age", className)} />;
}
