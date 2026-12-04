import { useState, type ReactNode } from "react";
import { AlertCircle, Inbox, Terminal } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  Badge,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Kbd,
  KbdGroup,
  Progress,
  Skeleton,
  Spinner,
  toast,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const FEEDBACK = "Feedback & Status";
const DISPLAY = "Display & Media";

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>;
}

function Column({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-md flex-col gap-3">{children}</div>;
}

function SonnerDemo() {
  return (
    <Row>
      <Button onClick={() => toast("Routine saved", { description: "It runs every morning." })}>
        Show toast
      </Button>
      <Button onClick={() => toast.success("Report sent")}>Success</Button>
      <Button onClick={() => toast.error("Could not reach the server")}>Error</Button>
      <Button
        onClick={() => toast("Routine deleted", { action: { label: "Undo", onClick: () => {} } })}
      >
        With action
      </Button>
    </Row>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(40);
  return (
    <Column>
      <Progress value={value} aria-label="Upload progress" />
      <Row>
        <Button size="sm" onClick={() => setValue((v) => Math.max(0, v - 20))}>
          Less
        </Button>
        <Button size="sm" onClick={() => setValue((v) => Math.min(100, v + 20))}>
          More
        </Button>
      </Row>
    </Column>
  );
}

export const feedbackDocs: Doc[] = [
  {
    id: "alert",
    group: FEEDBACK,
    title: "Alert",
    intro: "An inline message inside the page. Use the destructive variant for failures.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: (
          <Column>
            <Alert>
              <Terminal aria-hidden="true" />
              <AlertTitle>Heads up</AlertTitle>
              <AlertDescription>You can add components with the CLI.</AlertDescription>
            </Alert>
          </Column>
        ),
        code: `<Alert>
  <Terminal />
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>You can add components with the CLI.</AlertDescription>
</Alert>`,
      },
      {
        id: "destructive",
        title: "Destructive",
        demo: (
          <Column>
            <Alert variant="destructive">
              <AlertCircle aria-hidden="true" />
              <AlertTitle>Payment failed</AlertTitle>
              <AlertDescription>Check your card details and try again.</AlertDescription>
            </Alert>
          </Column>
        ),
        code: `<Alert variant="destructive">
  <AlertCircle />
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>Check your card details and try again.</AlertDescription>
</Alert>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "destructive"',
        fallback: "default",
        note: "Destructive tints the surface and icon with the failed state colour.",
      },
    ],
  },
  {
    id: "sonner",
    group: FEEDBACK,
    title: "Sonner",
    intro:
      "Toasts from the sonner library, styled with VDC tokens. It supersedes Toast. Mount one Toaster near the app root, then call toast() anywhere.",
    sections: [
      {
        id: "demo",
        title: "Toasts",
        note: "Sonner keeps layout and stacking. VDC removes its transitions until motion is designed.",
        demo: <SonnerDemo />,
        code: `import { Toaster, toast } from "@vendlinc/vdc";

// once, at the app root
<Toaster />

toast("Routine saved", { description: "It runs every morning." });
toast.success("Report sent");
toast.error("Could not reach the server");`,
      },
    ],
    props: [
      {
        name: "position",
        type: "string",
        fallback: "bottom-right",
        note: "Where toasts stack. All other sonner Toaster props pass through.",
      },
      {
        name: "toastOptions",
        type: "ToastOptions",
        note: "Merged over the VDC class names. `unstyled` is always on.",
      },
    ],
  },
  {
    id: "progress",
    group: FEEDBACK,
    title: "Progress",
    intro: "A sunken track with an orange fill. Always give it an accessible name.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: <ProgressDemo />,
        code: `<Progress value={40} aria-label="Upload progress" />`,
      },
    ],
    props: [
      { name: "value", type: "number | null", note: "Current value. Null shows an empty track." },
      { name: "max", type: "number", fallback: "100", note: "Value that fills the track." },
    ],
  },
  {
    id: "spinner",
    group: FEEDBACK,
    title: "Spinner",
    intro:
      "A static ring that says something is loading. It does not rotate until motion is designed.",
    sections: [
      {
        id: "sizes",
        title: "Sizes",
        demo: (
          <Row>
            <Spinner size="sm" />
            <Spinner />
            <Spinner size="lg" />
          </Row>
        ),
        code: `<Spinner size="sm" />
<Spinner />
<Spinner size="lg" />`,
      },
    ],
    props: [{ name: "size", type: '"sm" | "md" | "lg"', fallback: "md", note: "Ring diameter." }],
  },
  {
    id: "skeleton",
    group: FEEDBACK,
    title: "Skeleton",
    intro: "A static tinted block that holds the place of content while it loads.",
    sections: [
      {
        id: "card",
        title: "Card placeholder",
        demo: (
          <div className="flex items-center gap-3">
            <Skeleton style={{ width: "2.8571rem", height: "2.8571rem", borderRadius: "50%" }} />
            <div className="flex flex-col gap-2">
              <Skeleton style={{ width: "14rem", height: "1rem" }} />
              <Skeleton style={{ width: "10rem", height: "1rem" }} />
            </div>
          </div>
        ),
        code: `<Skeleton style={{ width: "14rem", height: "1rem" }} />`,
      },
    ],
  },
  {
    id: "badge",
    group: FEEDBACK,
    title: "Badge",
    intro: "A small label for status or category. Its text is never orange.",
    sections: [
      {
        id: "variants",
        title: "Variants",
        demo: (
          <Row>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </Row>
        ),
        code: `<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "secondary" | "destructive" | "outline"',
        fallback: "default",
        note: "Visual style.",
      },
      { name: "asChild", type: "boolean", note: "Style the child element, such as a link." },
    ],
  },
  {
    id: "empty",
    group: FEEDBACK,
    title: "Empty",
    intro:
      "The state of a list or page with nothing in it yet. Say what is missing and offer one next step.",
    sections: [
      {
        id: "default",
        title: "Default",
        stage: "inset",
        demo: (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Inbox aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle>No routines yet</EmptyTitle>
              <EmptyDescription>Create a routine and Miao will run it for you.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="primary">New routine</Button>
              <Button variant="ghost">Learn more</Button>
            </EmptyContent>
          </Empty>
        ),
        code: `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
    <EmptyTitle>No routines yet</EmptyTitle>
    <EmptyDescription>Create a routine and Miao will run it for you.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button variant="primary">New routine</Button>
  </EmptyContent>
</Empty>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "icon"',
        fallback: "default",
        note: "EmptyMedia only. Icon puts the media in a raised tile.",
      },
    ],
  },
  {
    id: "kbd",
    group: DISPLAY,
    title: "Kbd",
    intro: "A keyboard key. Wrap several in KbdGroup for a shortcut.",
    sections: [
      {
        id: "default",
        title: "Keys and shortcuts",
        demo: (
          <Row>
            <Kbd>Esc</Kbd>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>Shift</Kbd>
              <Kbd>P</Kbd>
            </KbdGroup>
          </Row>
        ),
        code: `<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
      },
    ],
  },
  {
    id: "avatar",
    group: DISPLAY,
    title: "Avatar",
    intro: "A round picture of a person or agent, with initials as the fallback.",
    sections: [
      {
        id: "default",
        title: "Image and fallback",
        demo: (
          <Row>
            <Avatar>
              <AvatarImage src="/missing.png" alt="Kai" />
              <AvatarFallback>KY</AvatarFallback>
            </Avatar>
            <Avatar size="sm">
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>LG</AvatarFallback>
            </Avatar>
          </Row>
        ),
        code: `<Avatar>
  <AvatarImage src="/kai.png" alt="Kai" />
  <AvatarFallback>KY</AvatarFallback>
</Avatar>`,
      },
      {
        id: "group",
        title: "Group",
        demo: (
          <AvatarGroup aria-label="Team">
            <Avatar>
              <AvatarFallback>AB</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>CD</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>EF</AvatarFallback>
            </Avatar>
          </AvatarGroup>
        ),
        code: `<AvatarGroup aria-label="Team">
  <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
  <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
</AvatarGroup>`,
      },
    ],
    props: [{ name: "size", type: '"sm" | "md" | "lg"', fallback: "md", note: "Avatar only." }],
  },
];
