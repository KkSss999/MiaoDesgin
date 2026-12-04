import { useState, type ReactNode } from "react";
import {
  AtSign,
  Bold,
  Italic,
  Mail,
  Search,
  Send,
  Underline,
  AlignCenter,
  AlignLeft,
  AlignRight,
} from "lucide-react";
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Label,
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
  RadioGroup,
  RadioGroupItem,
  REGEXP_ONLY_DIGITS,
  Slider,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const GROUP = "Form & Input";

function Col({ children }: { children: ReactNode }) {
  return <div className="grid w-full max-w-[26rem] gap-4">{children}</div>;
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>;
}

function OtpDemo() {
  const [code, setCode] = useState("");
  return (
    <Col>
      <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS} value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <span className="vdc-label">{code ? `entered ${code}` : "enter the 6-digit code"}</span>
    </Col>
  );
}

function CheckboxDemo() {
  const [all, setAll] = useState<boolean | "indeterminate">("indeterminate");
  return (
    <Col>
      <Field orientation="horizontal">
        <Checkbox id="cb-terms" defaultChecked />
        <FieldLabel htmlFor="cb-terms">Accept the terms</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-all" checked={all} onCheckedChange={setAll} />
        <FieldLabel htmlFor="cb-all">Select all (indeterminate)</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-off" />
        <FieldLabel htmlFor="cb-off">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-dis" disabled defaultChecked />
        <FieldLabel htmlFor="cb-dis">Disabled</FieldLabel>
      </Field>
    </Col>
  );
}

function SliderDemo() {
  const [value, setValue] = useState([40]);
  return (
    <Col>
      <Slider aria-label="Volume" value={value} onValueChange={setValue} max={100} step={1} />
      <span className="vdc-label">
        volume <span className="vdc-num">{value[0]}</span>
      </span>
      <Slider aria-label="Price range" defaultValue={[25, 70]} />
      <Slider aria-label="Disabled" defaultValue={[50]} disabled />
    </Col>
  );
}

export const formsADocs: Doc[] = [
  {
    id: "label",
    group: GROUP,
    title: "Label",
    intro:
      "The name of a control. Point it at the control with htmlFor, so a click on the label focuses the control and screen readers read the name.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Col>
            <div className="grid gap-2">
              <Label htmlFor="label-email">Email</Label>
              <Input id="label-email" placeholder="you@vendlinc.com" />
            </div>
          </Col>
        ),
        code: `import { Label, Input } from "@vendlinc/vdc";

<Label htmlFor="email">Email</Label>
<Input id="email" />`,
      },
    ],
    props: [
      { name: "htmlFor", type: "string", note: "The id of the control this label names." },
      { name: "…label", type: "LabelHTMLAttributes", note: "Everything else goes to the label." },
    ],
  },
  {
    id: "field",
    group: GROUP,
    title: "Field",
    intro:
      "Lays out one control with its label, description and error. FieldGroup stacks fields, FieldSet and FieldLegend group related ones.",
    sections: [
      {
        id: "form",
        title: "Fieldset",
        demo: (
          <FieldSet className="w-full max-w-[26rem]">
            <FieldLegend>Profile</FieldLegend>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="field-name">Name</FieldLabel>
                <Input id="field-name" placeholder="Evil Rabbit" />
                <FieldDescription>Shown on your routines.</FieldDescription>
              </Field>
              <Field invalid>
                <FieldLabel htmlFor="field-mail">Email</FieldLabel>
                <Input id="field-mail" defaultValue="not-an-email" aria-invalid="true" />
                <FieldError errors={[{ message: "Enter a valid email address." }]} />
              </Field>
              <FieldSeparator>or</FieldSeparator>
              <Field>
                <FieldLabel htmlFor="field-bio">Bio</FieldLabel>
                <Textarea id="field-bio" placeholder="A line about you" />
              </Field>
            </FieldGroup>
          </FieldSet>
        ),
        code: `import { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, Input } from "@vendlinc/vdc";

<FieldGroup>
  <Field invalid>
    <FieldLabel htmlFor="mail">Email</FieldLabel>
    <Input id="mail" aria-invalid="true" />
    <FieldError errors={[{ message: "Enter a valid email address." }]} />
  </Field>
</FieldGroup>`,
      },
      {
        id: "horizontal",
        title: "Horizontal and responsive",
        note: "Responsive fields are vertical in a narrow FieldGroup and horizontal once the group is wide.",
        demo: (
          <FieldGroup className="max-w-[40rem]">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="field-h">Weekly digest</FieldLabel>
                <FieldDescription>Sent every Monday morning.</FieldDescription>
              </FieldContent>
              <Checkbox id="field-h" defaultChecked />
            </Field>
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel htmlFor="field-r">Display name</FieldLabel>
                <FieldDescription>Responsive layout.</FieldDescription>
              </FieldContent>
              <Input id="field-r" className="sm:max-w-[14rem]" />
            </Field>
          </FieldGroup>
        ),
        code: `<Field orientation="horizontal">
  <FieldContent>
    <FieldLabel htmlFor="digest">Weekly digest</FieldLabel>
    <FieldDescription>Sent every Monday morning.</FieldDescription>
  </FieldContent>
  <Checkbox id="digest" />
</Field>`,
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "responsive"',
        fallback: "vertical",
        note: "Field only. Where the control sits relative to its label.",
      },
      {
        name: "invalid",
        type: "boolean",
        note: "Field only. Marks the label and the field inside as invalid.",
      },
      {
        name: "errors",
        type: "({ message?: string } | undefined)[]",
        note: "FieldError only. One message shows as text, several as a list. Children win.",
      },
      {
        name: "variant",
        type: '"legend" | "label"',
        fallback: "legend",
        note: "FieldLegend only.",
      },
    ],
  },
  {
    id: "button-group",
    group: GROUP,
    title: "Button Group",
    intro:
      "Joins related buttons, inputs and selects into one control. Give the group an aria-label.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Row>
            <ButtonGroup aria-label="History">
              <Button>Archive</Button>
              <Button>Report</Button>
              <Button>Snooze</Button>
            </ButtonGroup>
            <ButtonGroup aria-label="Page" orientation="vertical">
              <Button>Up</Button>
              <Button>Down</Button>
            </ButtonGroup>
          </Row>
        ),
        code: `import { ButtonGroup, Button } from "@vendlinc/vdc";

<ButtonGroup aria-label="History">
  <Button>Archive</Button>
  <Button>Report</Button>
</ButtonGroup>`,
      },
      {
        id: "mixed",
        title: "With text, separator and input",
        demo: (
          <Col>
            <ButtonGroup aria-label="Amount" className="w-full">
              <ButtonGroupText>US$</ButtonGroupText>
              <Input aria-label="Amount" placeholder="0.00" />
              <Button>Pay</Button>
            </ButtonGroup>
            <ButtonGroup aria-label="Reply">
              <Button>Reply</Button>
              <ButtonGroupSeparator />
              <Button>Reply all</Button>
            </ButtonGroup>
          </Col>
        ),
        code: `<ButtonGroup aria-label="Amount">
  <ButtonGroupText>US$</ButtonGroupText>
  <Input aria-label="Amount" />
  <Button>Pay</Button>
</ButtonGroup>`,
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        fallback: "horizontal",
        note: "Direction of the group. ButtonGroupSeparator takes the same prop.",
      },
    ],
  },
  {
    id: "input-group",
    group: GROUP,
    title: "Input Group",
    intro:
      "One sunken field around an input with icons, text and buttons. The focus ring sits on the whole group.",
    sections: [
      {
        id: "inline",
        title: "Inline addons",
        demo: (
          <Col>
            <InputGroup>
              <InputGroupAddon>
                <Search aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput placeholder="Search routines" aria-label="Search routines" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>12 results</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <InputGroup>
              <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput placeholder="vendlinc.com" aria-label="Domain" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Send">
                  <Send aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <InputGroup>
              <InputGroupAddon>
                <Mail aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput disabled placeholder="Disabled" aria-label="Disabled" />
            </InputGroup>
          </Col>
        ),
        code: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@vendlinc/vdc";

<InputGroup>
  <InputGroupAddon><Search /></InputGroupAddon>
  <InputGroupInput placeholder="Search routines" aria-label="Search routines" />
</InputGroup>`,
      },
      {
        id: "block",
        title: "Textarea with block addons",
        demo: (
          <Col>
            <InputGroup>
              <InputGroupAddon align="block-start">
                <InputGroupText>
                  <AtSign aria-hidden="true" />
                  message.ts
                </InputGroupText>
              </InputGroupAddon>
              <InputGroupTextarea placeholder="Write a note" aria-label="Note" />
              <InputGroupAddon align="block-end">
                <InputGroupText>0 / 200</InputGroupText>
                <InputGroupButton variant="primary" className="ms-auto">
                  Send
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Col>
        ),
        code: `<InputGroup>
  <InputGroupAddon align="block-start">…</InputGroupAddon>
  <InputGroupTextarea aria-label="Note" />
  <InputGroupAddon align="block-end">
    <InputGroupButton variant="primary">Send</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
      },
    ],
    props: [
      {
        name: "align",
        type: '"inline-start" | "inline-end" | "block-start" | "block-end"',
        fallback: "inline-start",
        note: "InputGroupAddon only. Which side of the input the strip sits on.",
      },
      {
        name: "size",
        type: '"xs" | "sm" | "icon-xs" | "icon-sm"',
        fallback: "xs",
        note: "InputGroupButton only.",
      },
    ],
  },
  {
    id: "input-otp",
    group: GROUP,
    title: "Input OTP",
    intro:
      "A one-time code split into slots, built on input-otp. Typing, pasting and autofill all work, and it keeps one real input for screen readers.",
    sections: [
      {
        id: "basic",
        title: "Grouped slots",
        demo: <OtpDemo />,
        code: `import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@vendlinc/vdc";

<InputOTP maxLength={6} value={code} onChange={setCode}>
  <InputOTPGroup>
    <InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
      },
      {
        id: "disabled",
        title: "Disabled",
        demo: (
          <InputOTP maxLength={4} disabled defaultValue="12">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        ),
        code: `<InputOTP maxLength={4} disabled>…</InputOTP>`,
      },
    ],
    props: [
      { name: "maxLength", type: "number", note: "Required. Number of characters." },
      { name: "value / onChange", type: "string / (value: string) => void", note: "Controlled." },
      {
        name: "pattern",
        type: "string",
        note: "Allowed characters. REGEXP_ONLY_DIGITS and two more are exported.",
      },
      { name: "onComplete", type: "() => void", note: "Called when every slot is filled." },
      {
        name: "index",
        type: "number",
        note: "InputOTPSlot only, required. Which character it shows.",
      },
    ],
  },
  {
    id: "textarea",
    group: GROUP,
    title: "Textarea",
    intro:
      "A sunken multi-line field. It grows with its content where the browser supports it, and resizes vertically.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Col>
            <Textarea placeholder="Describe the routine" aria-label="Description" />
            <Textarea aria-invalid="true" defaultValue="Too short" aria-label="Invalid" />
            <Textarea disabled placeholder="Disabled" aria-label="Disabled" />
          </Col>
        ),
        code: `import { Textarea } from "@vendlinc/vdc";

<Textarea placeholder="Describe the routine" aria-label="Description" />`,
      },
    ],
    props: [
      {
        name: "…textarea",
        type: "TextareaHTMLAttributes",
        note: "Everything goes to the textarea. aria-invalid draws the error ring.",
      },
    ],
  },
  {
    id: "checkbox",
    group: GROUP,
    title: "Checkbox",
    intro:
      'A sunken box that fills orange with a graphic mark when checked. Pair it with a label, and use checked="indeterminate" for a partly selected set.',
    sections: [
      {
        id: "basic",
        title: "States",
        demo: <CheckboxDemo />,
        code: `import { Checkbox, FieldLabel, Field } from "@vendlinc/vdc";

<Field orientation="horizontal">
  <Checkbox id="terms" defaultChecked />
  <FieldLabel htmlFor="terms">Accept the terms</FieldLabel>
</Field>`,
      },
    ],
    props: [
      {
        name: "checked / onCheckedChange",
        type: 'boolean | "indeterminate" / (checked) => void',
        note: "Controlled.",
      },
      { name: "defaultChecked", type: "boolean", note: "Uncontrolled." },
      { name: "disabled", type: "boolean", note: "Dims to 45% and ignores input." },
    ],
  },
  {
    id: "radio-group",
    group: GROUP,
    title: "Radio Group",
    intro: "One choice out of a few. Tab enters the group, arrow keys move and select.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Col>
            <RadioGroup defaultValue="comfortable" aria-label="Density">
              <Field orientation="horizontal">
                <RadioGroupItem value="default" id="rg-1" />
                <FieldLabel htmlFor="rg-1">Default</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="comfortable" id="rg-2" />
                <FieldLabel htmlFor="rg-2">Comfortable</FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="compact" id="rg-3" disabled />
                <FieldLabel htmlFor="rg-3">Compact (disabled)</FieldLabel>
              </Field>
            </RadioGroup>
          </Col>
        ),
        code: `import { RadioGroup, RadioGroupItem, Field, FieldLabel } from "@vendlinc/vdc";

<RadioGroup defaultValue="comfortable" aria-label="Density">
  <Field orientation="horizontal">
    <RadioGroupItem value="default" id="r1" />
    <FieldLabel htmlFor="r1">Default</FieldLabel>
  </Field>
</RadioGroup>`,
      },
    ],
    props: [
      {
        name: "value / onValueChange",
        type: "string / (value: string) => void",
        note: "Controlled.",
      },
      { name: "defaultValue", type: "string", note: "Uncontrolled." },
      { name: "value", type: "string", note: "RadioGroupItem only, required." },
    ],
  },
  {
    id: "native-select",
    group: GROUP,
    title: "Native Select",
    intro:
      "The browser's own select, drawn as a sunken field. Use it for short lists and on touch screens. For search or rich rows use a custom select.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Col>
            <NativeSelect aria-label="Status" defaultValue="active">
              <NativeSelectOption value="active">Active</NativeSelectOption>
              <NativeSelectOption value="paused">Paused</NativeSelectOption>
              <NativeSelectOption value="done">Done</NativeSelectOption>
            </NativeSelect>
            <NativeSelect aria-label="City" size="sm">
              <NativeSelectOptGroup label="East">
                <NativeSelectOption>Shanghai</NativeSelectOption>
                <NativeSelectOption>Hangzhou</NativeSelectOption>
              </NativeSelectOptGroup>
              <NativeSelectOptGroup label="West">
                <NativeSelectOption>Chengdu</NativeSelectOption>
              </NativeSelectOptGroup>
            </NativeSelect>
            <NativeSelect aria-label="Disabled" disabled>
              <NativeSelectOption>Disabled</NativeSelectOption>
            </NativeSelect>
          </Col>
        ),
        code: `import { NativeSelect, NativeSelectOption } from "@vendlinc/vdc";

<NativeSelect aria-label="Status" defaultValue="active">
  <NativeSelectOption value="active">Active</NativeSelectOption>
  <NativeSelectOption value="paused">Paused</NativeSelectOption>
</NativeSelect>`,
      },
    ],
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Height 32, 40 or 46px at 1080p.",
      },
      {
        name: "…select",
        type: "SelectHTMLAttributes",
        note: "Everything else goes to the select.",
      },
    ],
  },
  {
    id: "slider",
    group: GROUP,
    title: "Slider",
    intro:
      "Pick a number or a range. The filled part is orange, a graphic with no text on it. One thumb per value.",
    sections: [
      {
        id: "basic",
        title: "Single, range and disabled",
        demo: <SliderDemo />,
        code: `import { Slider } from "@vendlinc/vdc";

<Slider aria-label="Volume" value={value} onValueChange={setValue} />
<Slider aria-label="Price range" defaultValue={[25, 70]} />`,
      },
      {
        id: "vertical",
        title: "Vertical",
        demo: (
          <div className="flex h-40 justify-center">
            <Slider aria-label="Level" orientation="vertical" defaultValue={[60]} />
          </div>
        ),
        code: `<Slider aria-label="Level" orientation="vertical" defaultValue={[60]} />`,
      },
    ],
    props: [
      {
        name: "value / onValueChange",
        type: "number[] / (value: number[]) => void",
        note: "Controlled. The array length sets the thumb count.",
      },
      { name: "defaultValue", type: "number[]", note: "Uncontrolled." },
      { name: "min / max / step", type: "number", fallback: "0 / 100 / 1", note: "Range." },
      {
        name: "aria-label",
        type: "string",
        note: "Names every thumb. With a range, the thumb number is added.",
      },
    ],
  },
  {
    id: "toggle",
    group: "Misc",
    title: "Toggle",
    intro:
      "A two-state key. Pressed on, it stays sunk into the surface. Icon-only toggles need an aria-label.",
    sections: [
      {
        id: "variants",
        title: "Variants and sizes",
        demo: (
          <Row>
            <Toggle aria-label="Bold">
              <Bold aria-hidden="true" />
            </Toggle>
            <Toggle aria-label="Italic" variant="outline" defaultPressed>
              <Italic aria-hidden="true" />
            </Toggle>
            <Toggle variant="outline">
              <Underline aria-hidden="true" />
              Underline
            </Toggle>
            <Toggle size="sm" aria-label="Small bold">
              <Bold aria-hidden="true" />
            </Toggle>
            <Toggle size="lg" variant="outline" aria-label="Large bold">
              <Bold aria-hidden="true" />
            </Toggle>
            <Toggle variant="outline" disabled>
              Disabled
            </Toggle>
          </Row>
        ),
        code: `import { Toggle } from "@vendlinc/vdc";

<Toggle aria-label="Bold"><Bold /></Toggle>
<Toggle variant="outline" defaultPressed>Italic</Toggle>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "outline"',
        fallback: "default",
        note: "Flat, or a raised key when off.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Height 32, 40 or 46px at 1080p.",
      },
      {
        name: "pressed / onPressedChange",
        type: "boolean / (pressed: boolean) => void",
        note: "Controlled.",
      },
      { name: "defaultPressed", type: "boolean", note: "Uncontrolled." },
    ],
  },
  {
    id: "toggle-group",
    group: "Misc",
    title: "Toggle Group",
    intro:
      'A row of toggles. type="single" picks one, type="multiple" picks any. Tab enters the group and arrow keys move between items.',
    sections: [
      {
        id: "multiple",
        title: "Multiple",
        demo: (
          <ToggleGroup type="multiple" variant="outline" aria-label="Text style">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <Bold aria-hidden="true" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <Italic aria-hidden="true" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline">
              <Underline aria-hidden="true" />
            </ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `import { ToggleGroup, ToggleGroupItem } from "@vendlinc/vdc";

<ToggleGroup type="multiple" variant="outline" aria-label="Text style">
  <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
  <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        id: "single",
        title: "Single, spaced and small",
        demo: (
          <Row>
            <ToggleGroup type="single" defaultValue="left" aria-label="Alignment" size="sm">
              <ToggleGroupItem value="left" aria-label="Left">
                <AlignLeft aria-hidden="true" />
              </ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="Center">
                <AlignCenter aria-hidden="true" />
              </ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="Right">
                <AlignRight aria-hidden="true" />
              </ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup
              type="single"
              variant="outline"
              spacing={2}
              defaultValue="day"
              aria-label="Range"
            >
              <ToggleGroupItem value="day">Day</ToggleGroupItem>
              <ToggleGroupItem value="week">Week</ToggleGroupItem>
              <ToggleGroupItem value="month">Month</ToggleGroupItem>
            </ToggleGroup>
          </Row>
        ),
        code: `<ToggleGroup type="single" variant="outline" spacing={2} defaultValue="day" aria-label="Range">
  <ToggleGroupItem value="day">Day</ToggleGroupItem>
  <ToggleGroupItem value="week">Week</ToggleGroupItem>
</ToggleGroup>`,
      },
    ],
    props: [
      { name: "type", type: '"single" | "multiple"', note: "Required. How many items can be on." },
      {
        name: "value / onValueChange",
        type: "string | string[] / (value) => void",
        note: "Controlled. A string for single, an array for multiple.",
      },
      { name: "variant / size", type: "as Toggle", note: "Set once for every item in the group." },
      {
        name: "spacing",
        type: "number",
        fallback: "0",
        note: "Gap between items in spacing units. 0 joins them into one piece.",
      },
    ],
  },
];
