import {
  createContext,
  use,
  useCallback,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Check, ChevronsUpDown, Mic } from "lucide-react";
import { cx } from "../../cx";
import { Button } from "../Button";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../forms-b/Command";

/** The part of `MediaDeviceInfo` the selector reads. Real devices satisfy it. */
export type AudioDevice = Pick<MediaDeviceInfo, "deviceId" | "label"> & { kind?: string };

const fallbackDevices: AudioDevice[] = [
  { deviceId: "default", label: "Default microphone", kind: "audioinput" },
  { deviceId: "built-in", label: "Built-in microphone (05AC:8104)", kind: "audioinput" },
  { deviceId: "usb", label: "USB audio interface (1235:8211)", kind: "audioinput" },
];

export type UseAudioDevicesResult = {
  devices: AudioDevice[];
  loading: boolean;
  error: string | null;
  hasPermission: boolean;
  loadDevices: () => Promise<void>;
};

/**
 * Lists audio inputs. Labels stay empty until the user grants microphone access, so
 * `loadDevices` asks once. Without `navigator.mediaDevices` it falls back to a sample list.
 */
export function useAudioDevices(): UseAudioDevicesResult {
  const supported = typeof navigator !== "undefined" && !!navigator.mediaDevices?.enumerateDevices;
  const [devices, setDevices] = useState<AudioDevice[]>(supported ? [] : fallbackDevices);
  const [loading, setLoading] = useState(supported);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(!supported);

  const enumerate = useCallback(async () => {
    if (!supported) return;
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      const inputs = all.filter((device) => device.kind === "audioinput");
      setDevices(inputs.length > 0 ? inputs : fallbackDevices);
      setHasPermission(inputs.some((device) => device.label !== ""));
      setError(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not list microphones.");
      setDevices(fallbackDevices);
    } finally {
      setLoading(false);
    }
  }, [supported]);

  useEffect(() => {
    if (!supported) return;
    void enumerate();
    navigator.mediaDevices.addEventListener("devicechange", enumerate);
    return () => navigator.mediaDevices.removeEventListener("devicechange", enumerate);
  }, [supported, enumerate]);

  const loadDevices = useCallback(async () => {
    if (!supported || hasPermission) return;
    setLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      for (const track of stream.getTracks()) track.stop();
      await enumerate();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Microphone access was denied.");
      setLoading(false);
    }
  }, [supported, hasPermission, enumerate]);

  return { devices, loading, error, hasPermission, loadDevices };
}

type MicSelectorState = {
  value: string | undefined;
  select: (deviceId: string) => void;
  devices: AudioDevice[];
};

const MicSelectorContext = createContext<MicSelectorState | null>(null);

function useMicSelector() {
  const ctx = use(MicSelectorContext);
  if (!ctx) throw new Error("Mic selector parts must sit inside <MicSelector>.");
  return ctx;
}

export type MicSelectorProps = ComponentProps<typeof Popover> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (deviceId: string) => void;
  /** Override the device list, for demos and tests. Skips the permission request. */
  devices?: AudioDevice[];
};

export function MicSelector({
  value: valueProp,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  devices: devicesProp,
  ...rest
}: MicSelectorProps) {
  const [inner, setInner] = useState(defaultValue);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const live = useAudioDevices();
  const devices = devicesProp ?? live.devices;
  const value = valueProp ?? inner ?? devices[0]?.deviceId;
  const open = openProp ?? innerOpen;

  const state: MicSelectorState = {
    value,
    select: (deviceId) => {
      setInner(deviceId);
      onValueChange?.(deviceId);
      setInnerOpen(false);
      onOpenChange?.(false);
    },
    devices,
  };

  return (
    <MicSelectorContext value={state}>
      <Popover
        {...rest}
        open={open}
        onOpenChange={(next) => {
          setInnerOpen(next);
          onOpenChange?.(next);
          if (next && !devicesProp) void live.loadDevices();
        }}
      />
    </MicSelectorContext>
  );
}

export type MicSelectorTriggerProps = ComponentProps<typeof Button>;

export function MicSelectorTrigger({ className, children, ...rest }: MicSelectorTriggerProps) {
  return (
    <PopoverTrigger asChild>
      <Button
        role="combobox"
        aria-label="Microphone"
        {...rest}
        className={cx("vdc-mic-selector-trigger", className)}
      >
        <Mic aria-hidden="true" />
        {children ?? <MicSelectorValue />}
        <ChevronsUpDown aria-hidden="true" />
      </Button>
    </PopoverTrigger>
  );
}

export function MicSelectorValue({ className, ...rest }: ComponentProps<"span">) {
  const { value, devices } = useMicSelector();
  const device = devices.find((item) => item.deviceId === value);
  return (
    <span
      {...rest}
      className={cx("vdc-mic-selector-value", className)}
      data-placeholder={device ? undefined : ""}
    >
      {device ? <MicSelectorLabel device={device} /> : "Select microphone"}
    </span>
  );
}

export type MicSelectorContentProps = ComponentProps<typeof Command> & {
  popoverOptions?: ComponentProps<typeof PopoverContent>;
};

export function MicSelectorContent({ popoverOptions, ...rest }: MicSelectorContentProps) {
  return (
    <PopoverContent
      align="start"
      {...popoverOptions}
      className={cx("vdc-mic-selector-content", popoverOptions?.className)}
    >
      <Command {...rest} />
    </PopoverContent>
  );
}

export function MicSelectorInput(props: ComponentProps<typeof CommandInput>) {
  return (
    <CommandInput placeholder="Search microphones…" aria-label="Search microphones" {...props} />
  );
}

export type MicSelectorListProps = Omit<ComponentProps<typeof CommandList>, "children"> & {
  /** Render one `MicSelectorItem` per device. */
  children: (devices: AudioDevice[]) => ReactNode;
};

export function MicSelectorList({ children, ...rest }: MicSelectorListProps) {
  const { devices } = useMicSelector();
  return <CommandList {...rest}>{children(devices)}</CommandList>;
}

export function MicSelectorEmpty({
  children = "No microphone found.",
  ...rest
}: ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty {...rest}>{children}</CommandEmpty>;
}

export function MicSelectorGroup(props: ComponentProps<typeof CommandGroup>) {
  return <CommandGroup {...props} />;
}

export function MicSelectorItem({ value, children, ...rest }: ComponentProps<typeof CommandItem>) {
  const ctx = useMicSelector();
  return (
    <CommandItem {...rest} value={value} onSelect={(next) => ctx.select(next)}>
      {children}
      <Check
        aria-hidden="true"
        className="vdc-command-check"
        data-checked={value === ctx.value ? "" : undefined}
      />
    </CommandItem>
  );
}

/** Shows a device name and mutes a trailing `(1234:abcd)` hardware id. */
export function MicSelectorLabel({
  device,
  className,
  ...rest
}: ComponentProps<"span"> & { device: AudioDevice }) {
  const match = /^(.*?)\s*\(([0-9a-fA-F]{4}:[0-9a-fA-F]{4})\)\s*$/.exec(device.label);
  const name = match ? match[1] : device.label;
  return (
    <span {...rest} className={cx("vdc-mic-selector-label", className)}>
      <span>{name || `Microphone ${device.deviceId.slice(0, 6)}`}</span>
      {match ? <span className="vdc-mic-selector-id">({match[2]})</span> : null}
    </span>
  );
}
