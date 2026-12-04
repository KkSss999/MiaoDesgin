import { useState, type ReactNode } from "react";
import { MoreHorizontal, Plus, Search, Settings, Sparkles, Trash2 } from "lucide-react";
import {
  Button,
  Card,
  CardBody,
  CardButton,
  CardMeta,
  CardTitle,
  IconButton,
  Input,
  Segmented,
  Status,
  Switch,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>;
}

const rangeOptions = [
  { value: "day", label: "Today" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
] as const;

function SegmentedDemo({ size }: { size?: "sm" | "md" }) {
  const [range, setRange] = useState<"day" | "week" | "month">("day");
  return (
    <Segmented label="Range" size={size} options={rangeOptions} value={range} onChange={setRange} />
  );
}

function SwitchDemo() {
  const [notify, setNotify] = useState(true);
  const [sound, setSound] = useState(false);
  return (
    <Row>
      <Switch checked={notify} onChange={setNotify}>
        Notify when done
      </Switch>
      <Switch checked={sound} onChange={setSound}>
        Sound
      </Switch>
      <Switch checked disabled onChange={() => {}}>
        Disabled
      </Switch>
    </Row>
  );
}

export const coreDocs: Doc[] = [
  {
    id: "button",
    group: "Form & Input",
    title: "Button",
    intro:
      "Put one primary button in a view. A pressed button sinks into the surface. For icon-only actions use IconButton and give it a name.",
    sections: [
      {
        id: "variants",
        title: "Variants",
        note: "The primary button is solid ink: dark on light, white on dark. It is not orange, because orange never carries text.",
        demo: (
          <Row>
            <Button variant="primary" icon={<Sparkles aria-hidden="true" />}>
              Start creating
            </Button>
            <Button icon={<Plus aria-hidden="true" />}>New routine</Button>
            <Button variant="ghost">Cancel</Button>
          </Row>
        ),
        code: `import { Button } from "@vendlinc/vdc";

<Button variant="primary" icon={<Sparkles />}>Start creating</Button>
<Button icon={<Plus />}>New routine</Button>
<Button variant="ghost">Cancel</Button>`,
      },
      {
        id: "sizes",
        title: "Sizes",
        demo: (
          <Row>
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary">Medium</Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
        ),
        code: `<Button size="sm">Small</Button>
<Button>Medium</Button>
<Button size="lg">Large</Button>`,
      },
      {
        id: "icon-only",
        title: "Icon only",
        demo: (
          <Row>
            <IconButton label="Settings">
              <Settings aria-hidden="true" />
            </IconButton>
            <IconButton label="More" variant="secondary">
              <MoreHorizontal aria-hidden="true" />
            </IconButton>
            <IconButton label="Delete" variant="secondary" size="sm">
              <Trash2 aria-hidden="true" />
            </IconButton>
          </Row>
        ),
        code: `<IconButton label="Settings"><Settings /></IconButton>`,
      },
      {
        id: "disabled",
        title: "Disabled",
        demo: (
          <Row>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <Button disabled>Disabled</Button>
          </Row>
        ),
        code: `<Button disabled>Disabled</Button>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "ghost"',
        fallback: "secondary",
        note: "Visual style.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Height 32, 40 or 46px at 1080p.",
      },
      { name: "icon", type: "ReactNode", note: "Leading icon. The button sets its size." },
      {
        name: "label",
        type: "string",
        note: "IconButton only, required. Read by screen readers and shown as the tooltip.",
      },
    ],
  },
  {
    id: "input",
    group: "Form & Input",
    title: "Input",
    intro: "A sunken text field. The orange focus ring sits on the field when it has focus.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <div className="grid w-full max-w-[26rem] gap-3">
            <Input
              icon={<Search aria-hidden="true" />}
              placeholder="Search routines"
              aria-label="Search routines"
            />
            <Input placeholder="No icon" aria-label="No icon" />
          </div>
        ),
        code: `import { Input } from "@vendlinc/vdc";

<Input icon={<Search />} placeholder="Search routines" aria-label="Search routines" />`,
      },
      {
        id: "sizes",
        title: "Sizes and disabled",
        demo: (
          <div className="grid w-full max-w-[26rem] gap-3">
            <Input size="sm" placeholder="Small" aria-label="Small" />
            <Input size="lg" placeholder="Large" aria-label="Large" />
            <Input disabled placeholder="Disabled" aria-label="Disabled" />
          </div>
        ),
        code: `<Input size="sm" />
<Input size="lg" />
<Input disabled />`,
      },
    ],
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Height 32, 40 or 46px at 1080p.",
      },
      { name: "icon", type: "ReactNode", note: "Leading icon, such as a search glass." },
      {
        name: "…input",
        type: "InputHTMLAttributes",
        note: "Everything else goes to the inner input.",
      },
    ],
  },
  {
    id: "segmented",
    group: "Form & Input",
    title: "Segmented",
    intro: "Pick one of a few options. Tab enters the group, arrow keys move and select.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Row>
            <SegmentedDemo />
            <SegmentedDemo size="sm" />
          </Row>
        ),
        code: `import { Segmented } from "@vendlinc/vdc";

<Segmented
  label="Range"
  value={range}
  onChange={setRange}
  options={[
    { value: "day", label: "Today" },
    { value: "week", label: "Week" },
  ]}
/>`,
      },
    ],
    props: [
      { name: "label", type: "string", note: "Required. Names the group for screen readers." },
      { name: "options", type: "{ value, label }[]", note: "The choices." },
      { name: "value / onChange", type: "T / (value: T) => void", note: "Controlled." },
      { name: "size", type: '"sm" | "md"', fallback: "md", note: "Size." },
    ],
  },
  {
    id: "switch",
    group: "Form & Input",
    title: "Switch",
    intro:
      "An on/off setting that takes effect at once. The track turns orange when on. That is a graphic, not text.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <SwitchDemo />,
        code: `import { Switch } from "@vendlinc/vdc";

<Switch checked={notify} onChange={setNotify}>Notify when done</Switch>`,
      },
    ],
    props: [
      {
        name: "checked / onChange",
        type: "boolean / (checked: boolean) => void",
        note: "Controlled.",
      },
      { name: "children", type: "ReactNode", note: "Label text. Without it, pass aria-label." },
    ],
  },
  {
    id: "status",
    group: "Feedback & Status",
    title: "Status",
    intro:
      "A dot plus words. The words always stay. Running is an orange dot with ink text, because orange never carries text.",
    sections: [
      {
        id: "kinds",
        title: "Kinds",
        demo: (
          <Row>
            <Status kind="running">Miao is working</Status>
            <Status kind="waiting">Needs you</Status>
            <Status kind="done">Done</Status>
            <Status kind="failed">Failed</Status>
            <Status kind="unknown">Result unconfirmed</Status>
          </Row>
        ),
        code: `import { Status } from "@vendlinc/vdc";

<Status kind="running">Miao is working</Status>`,
      },
    ],
    props: [
      {
        name: "kind",
        type: '"running" | "waiting" | "done" | "failed" | "unknown"',
        note: "Required.",
      },
    ],
  },
  {
    id: "card",
    group: "Display & Media",
    title: "Card",
    intro:
      "Three raised levels. Use CardButton when the whole card is clickable. Glass is only for floating surfaces.",
    sections: [
      {
        id: "levels",
        title: "Levels",
        stage: "inset",
        demo: (
          <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-5">
            <Card level={1}>
              <span className="vdc-label">level 1</span>
              <CardTitle>Daily store review</CardTitle>
              <CardBody>Read yesterday's report and sum up sales and refunds.</CardBody>
            </Card>
            <CardButton>
              <span className="vdc-label">level 2 · clickable</span>
              <CardTitle>Competitor price check</CardTitle>
              <CardBody>Every Monday, check price changes on 12 competitors.</CardBody>
              <CardMeta>
                <Status kind="running">Miao is working</Status>
                <span className="vdc-num">09:30</span>
              </CardMeta>
            </CardButton>
            <Card level={3}>
              <span className="vdc-label">level 3</span>
              <CardTitle>List a new product</CardTitle>
              <CardBody>Submits once you confirm the main image and the price.</CardBody>
              <CardMeta>
                <Status kind="waiting">Needs you</Status>
              </CardMeta>
            </Card>
          </div>
        ),
        code: `import { Card, CardButton, CardTitle, CardBody, CardMeta } from "@vendlinc/vdc";

<CardButton onClick={open}>
  <CardTitle>Competitor price check</CardTitle>
  <CardBody>Every Monday, check price changes on 12 competitors.</CardBody>
  <CardMeta><Status kind="running">Miao is working</Status></CardMeta>
</CardButton>`,
      },
    ],
    props: [
      { name: "level", type: "1 | 2 | 3", fallback: "2", note: "Raised level." },
      {
        name: "glass",
        type: "boolean",
        fallback: "false",
        note: "Use the glass material. Floating surfaces only.",
      },
    ],
  },
];
