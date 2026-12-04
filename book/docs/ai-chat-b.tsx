import { useState } from "react";
import { FileText, ListTodo, Search } from "lucide-react";
import {
  Agent,
  AgentContent,
  AgentHeader,
  AgentInstructions,
  AgentOutput,
  AgentTool,
  AgentTools,
  Button,
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResult,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
  Checkpoint,
  CheckpointIcon,
  CheckpointTrigger,
  Confirmation,
  ConfirmationAccepted,
  ConfirmationAction,
  ConfirmationActions,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
  Context,
  ContextCacheUsage,
  ContextContent,
  ContextContentBody,
  ContextContentFooter,
  ContextContentHeader,
  ContextInputUsage,
  ContextOutputUsage,
  ContextReasoningUsage,
  ContextTrigger,
  InlineCitation,
  InlineCitationCard,
  InlineCitationCardBody,
  InlineCitationCardTrigger,
  InlineCitationCarousel,
  InlineCitationCarouselContent,
  InlineCitationCarouselHeader,
  InlineCitationCarouselIndex,
  InlineCitationCarouselItem,
  InlineCitationCarouselNext,
  InlineCitationCarouselPrev,
  InlineCitationSource,
  InlineCitationText,
  Plan,
  PlanAction,
  PlanContent,
  PlanDescription,
  PlanFooter,
  PlanHeader,
  PlanTitle,
  PlanTrigger,
  Queue,
  QueueItem,
  QueueItemContent,
  QueueItemDescription,
  QueueItemIndicator,
  QueueList,
  QueueSection,
  QueueSectionContent,
  QueueSectionLabel,
  QueueSectionTrigger,
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  Source,
  Sources,
  SourcesContent,
  SourcesTrigger,
  Task,
  TaskContent,
  TaskItem,
  TaskItemFile,
  TaskTrigger,
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@vendlinc/vdc";
import type { ToolState } from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const GROUP = "AI Elements: Reasoning & Agents";

const reasoningText = `The user wants a weekly report. I should:

1. Pull the order counts for the last seven days.
2. Compare them with the previous week.
3. Flag any day that moved more than **20%**.

Monday and Thursday stand out, so I will mention both.`;

function ReasoningDemo() {
  const [streaming, setStreaming] = useState(true);
  return (
    <div className="grid w-full max-w-[32rem] gap-3">
      <Reasoning isStreaming={streaming}>
        <ReasoningTrigger />
        <ReasoningContent>{reasoningText}</ReasoningContent>
      </Reasoning>
      <div>
        <Button size="sm" onClick={() => setStreaming((s) => !s)}>
          {streaming ? "Finish thinking" : "Think again"}
        </Button>
      </div>
    </div>
  );
}

function ReasoningDoneDemo() {
  return (
    <div className="w-full max-w-[32rem]">
      <Reasoning defaultOpen={false} duration={6}>
        <ReasoningTrigger />
        <ReasoningContent>{reasoningText}</ReasoningContent>
      </Reasoning>
    </div>
  );
}

function ChainDemo() {
  return (
    <div className="w-full max-w-[32rem]">
      <ChainOfThought defaultOpen>
        <ChainOfThoughtHeader />
        <ChainOfThoughtContent>
          <ChainOfThoughtStep
            icon={Search}
            label="Searching for profiles"
            description="Looking up the three founders"
            status="complete"
          >
            <ChainOfThoughtSearchResults>
              <ChainOfThoughtSearchResult>linkedin.com</ChainOfThoughtSearchResult>
              <ChainOfThoughtSearchResult>github.com</ChainOfThoughtSearchResult>
              <ChainOfThoughtSearchResult>crunchbase.com</ChainOfThoughtSearchResult>
            </ChainOfThoughtSearchResults>
          </ChainOfThoughtStep>
          <ChainOfThoughtStep
            icon={FileText}
            label="Reading the funding page"
            description="Extracting round size and date"
            status="active"
          />
          <ChainOfThoughtStep label="Writing the summary" status="pending" />
        </ChainOfThoughtContent>
      </ChainOfThought>
    </div>
  );
}

const sourceList = [
  { href: "https://example.com/handbook", title: "Team handbook" },
  { href: "https://example.org/release-notes", title: "Release notes 4.2" },
  { href: "https://example.net/pricing", title: "Pricing FAQ" },
];

function SourcesDemo() {
  return (
    <div className="w-full max-w-[28rem]">
      <Sources>
        <SourcesTrigger count={sourceList.length} />
        <SourcesContent>
          {sourceList.map((s) => (
            <Source key={s.href} href={s.href} title={s.title} />
          ))}
        </SourcesContent>
      </Sources>
    </div>
  );
}

const citations = [
  {
    title: "Release notes 4.2",
    url: "https://example.org/release-notes",
    description: "Lists the changes shipped in 4.2, including the new export options.",
  },
  {
    title: "Pricing FAQ",
    url: "https://example.net/pricing",
    description: "Answers common questions about seats, billing cycles and refunds.",
  },
];

function CitationDemo() {
  return (
    <p className="max-w-[32rem] text-ink-1">
      Exports now include a CSV option{" "}
      <InlineCitation>
        <InlineCitationText>since version 4.2</InlineCitationText>
        <InlineCitationCard>
          <InlineCitationCardTrigger sources={citations.map((c) => c.url)} />
          <InlineCitationCardBody>
            <InlineCitationCarousel>
              <InlineCitationCarouselHeader>
                <InlineCitationCarouselPrev />
                <InlineCitationCarouselIndex />
                <InlineCitationCarouselNext />
              </InlineCitationCarouselHeader>
              <InlineCitationCarouselContent>
                {citations.map((c) => (
                  <InlineCitationCarouselItem key={c.url}>
                    <InlineCitationSource title={c.title} url={c.url} description={c.description} />
                  </InlineCitationCarouselItem>
                ))}
              </InlineCitationCarouselContent>
            </InlineCitationCarousel>
          </InlineCitationCardBody>
        </InlineCitationCard>
      </InlineCitation>
      .
    </p>
  );
}

function PlanDemo({ streaming }: { streaming?: boolean }) {
  return (
    <div className="w-full max-w-[32rem]">
      <Plan defaultOpen isStreaming={streaming}>
        <PlanHeader>
          <div>
            <PlanTitle>Migrate the settings page</PlanTitle>
            <PlanDescription>
              Move the form to the new field components in three steps.
            </PlanDescription>
          </div>
          <PlanAction>
            <PlanTrigger />
          </PlanAction>
        </PlanHeader>
        <PlanContent>
          <ol className="m-0 grid gap-1 ps-5 text-ink-2">
            <li>Replace the inputs with Field and Input.</li>
            <li>Wire validation messages to the new error slot.</li>
            <li>Remove the old stylesheet.</li>
          </ol>
        </PlanContent>
        <PlanFooter>
          <Button size="sm">Not now</Button>
          <Button size="sm" variant="primary">
            Build
          </Button>
        </PlanFooter>
      </Plan>
    </div>
  );
}

function TaskDemo() {
  return (
    <div className="w-full max-w-[32rem]">
      <Task defaultOpen>
        <TaskTrigger title="Found 3 files that import the old Button" />
        <TaskContent>
          <TaskItem>
            Reading <TaskItemFile>src/pages/Settings.tsx</TaskItemFile>
          </TaskItem>
          <TaskItem>
            Reading <TaskItemFile>src/pages/Billing.tsx</TaskItemFile>
          </TaskItem>
          <TaskItem>
            Editing <TaskItemFile>src/components/Header.tsx</TaskItemFile>
          </TaskItem>
        </TaskContent>
      </Task>
    </div>
  );
}

const todos = [
  { id: "1", title: "Write the migration", description: "Adds the archived_at column", done: true },
  { id: "2", title: "Backfill existing rows", done: true },
  {
    id: "3",
    title: "Update the API handlers",
    description: "Three routes read the old column",
    done: false,
  },
  { id: "4", title: "Add tests", done: false },
];

function QueueDemo() {
  const pending = todos.filter((t) => !t.done);
  const complete = todos.filter((t) => t.done);
  return (
    <div className="w-full max-w-[26rem]">
      <Queue>
        <QueueSection>
          <QueueSectionTrigger>
            <QueueSectionLabel
              label="Pending"
              count={pending.length}
              icon={<ListTodo aria-hidden="true" />}
            />
          </QueueSectionTrigger>
          <QueueSectionContent>
            <QueueList>
              {pending.map((t) => (
                <QueueItem key={t.id}>
                  <QueueItemIndicator />
                  <QueueItemContent>{t.title}</QueueItemContent>
                  {t.description ? (
                    <QueueItemDescription>{t.description}</QueueItemDescription>
                  ) : null}
                </QueueItem>
              ))}
            </QueueList>
          </QueueSectionContent>
        </QueueSection>
        <QueueSection defaultOpen={false}>
          <QueueSectionTrigger>
            <QueueSectionLabel label="Completed" count={complete.length} />
          </QueueSectionTrigger>
          <QueueSectionContent>
            <QueueList>
              {complete.map((t) => (
                <QueueItem key={t.id}>
                  <QueueItemIndicator completed />
                  <QueueItemContent completed>{t.title}</QueueItemContent>
                </QueueItem>
              ))}
            </QueueList>
          </QueueSectionContent>
        </QueueSection>
      </Queue>
    </div>
  );
}

function CheckpointDemo() {
  const [restored, setRestored] = useState<string | null>(null);
  return (
    <div className="grid w-full max-w-[32rem] gap-3">
      <p className="m-0 text-ink-2">Here is the first draft of the intro.</p>
      <Checkpoint>
        <CheckpointIcon />
        <CheckpointTrigger
          tooltip="Restore the chat to this point"
          onClick={() => setRestored("Draft 1")}
        >
          Draft 1
        </CheckpointTrigger>
      </Checkpoint>
      <p className="m-0 text-ink-2">I shortened it and moved the example up.</p>
      <Checkpoint>
        <CheckpointIcon />
        <CheckpointTrigger
          tooltip="Restore the chat to this point"
          onClick={() => setRestored("Draft 2")}
        >
          Draft 2
        </CheckpointTrigger>
      </Checkpoint>
      <p className="m-0 text-ink-3" aria-live="polite">
        {restored ? `Restored to ${restored}.` : "Nothing restored yet."}
      </p>
    </div>
  );
}

function ConfirmationDemo() {
  const [state, setState] = useState<ToolState>("approval-requested");
  const [approved, setApproved] = useState<boolean | undefined>();
  const approval = { id: "call-1", approved };
  return (
    <div className="grid w-full max-w-[32rem] gap-3">
      <Confirmation approval={approval} state={state}>
        <ConfirmationTitle>
          <ConfirmationRequest>
            This tool wants to delete <code>/tmp/build-cache</code>. Allow it?
          </ConfirmationRequest>
          <ConfirmationAccepted>You approved this tool call.</ConfirmationAccepted>
          <ConfirmationRejected>You rejected this tool call.</ConfirmationRejected>
        </ConfirmationTitle>
        <ConfirmationActions>
          <ConfirmationAction
            onClick={() => {
              setApproved(false);
              setState("approval-responded");
            }}
          >
            Reject
          </ConfirmationAction>
          <ConfirmationAction
            variant="primary"
            onClick={() => {
              setApproved(true);
              setState("approval-responded");
            }}
          >
            Approve
          </ConfirmationAction>
        </ConfirmationActions>
      </Confirmation>
      <div>
        <Button
          size="sm"
          onClick={() => {
            setApproved(undefined);
            setState("approval-requested");
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}

function ContextDemo() {
  return (
    <Context
      maxTokens={128000}
      usedTokens={42300}
      usage={{
        inputTokens: 28000,
        outputTokens: 9300,
        reasoningTokens: 3200,
        cachedInputTokens: 1800,
      }}
      pricing={{ input: 3, output: 15, reasoning: 15, cachedInput: 0.3 }}
    >
      <ContextTrigger />
      <ContextContent>
        <ContextContentHeader />
        <ContextContentBody>
          <ContextInputUsage />
          <ContextOutputUsage />
          <ContextReasoningUsage />
          <ContextCacheUsage />
        </ContextContentBody>
        <ContextContentFooter />
      </ContextContent>
    </Context>
  );
}

const weatherInput = { location: "San Francisco", units: "celsius" };

const toolStates: { state: ToolState; label: string }[] = [
  { state: "input-streaming", label: "Pending" },
  { state: "input-available", label: "Running" },
  { state: "approval-requested", label: "Awaiting approval" },
  { state: "approval-responded", label: "Responded" },
  { state: "output-available", label: "Completed" },
  { state: "output-error", label: "Error" },
  { state: "output-denied", label: "Denied" },
];

function ToolDemo() {
  return (
    <div className="w-full max-w-[32rem]">
      <Tool defaultOpen>
        <ToolHeader type="tool-fetch_weather_data" state="output-available" />
        <ToolContent>
          <ToolInput input={weatherInput} />
          <ToolOutput
            output={
              <div>
                <strong>Weather for San Francisco</strong>
                <div>Temperature: 17 °C, partly cloudy</div>
                <div>Humidity: 72%</div>
              </div>
            }
          />
        </ToolContent>
      </Tool>
    </div>
  );
}

function ToolStatesDemo() {
  return (
    <div className="grid w-full max-w-[32rem] gap-2">
      {toolStates.map(({ state, label }) => (
        <Tool key={state} defaultOpen={state === "output-error"}>
          <ToolHeader type="tool-search_docs" state={state} title={`search_docs · ${label}`} />
          <ToolContent>
            <ToolInput input={{ query: "refund policy" }} />
            {state === "output-error" ? (
              <ToolOutput errorText="Request timed out after 30 seconds." />
            ) : null}
          </ToolContent>
        </Tool>
      ))}
    </div>
  );
}

const schemaText = `z.object({
  summary: z.string(),
  risks: z.array(z.string()),
  confidence: z.number().min(0).max(1),
})`;

function AgentDemo() {
  return (
    <div className="w-full max-w-[34rem]">
      <Agent>
        <AgentHeader name="Release reviewer" model="anthropic/claude-sonnet-4-5" />
        <AgentContent>
          <AgentInstructions>
            Review the diff for breaking changes. Report each risk in one sentence and say how sure
            you are.
          </AgentInstructions>
          <AgentTools type="multiple">
            <AgentTool
              value="read_diff"
              tool={{
                description: "Read the unified diff for a pull request.",
                inputSchema: {
                  type: "object",
                  properties: { pr: { type: "number" } },
                  required: ["pr"],
                },
              }}
            />
            <AgentTool
              value="search_changelog"
              tool={{
                description: "Search past release notes.",
                inputSchema: { type: "object", properties: { query: { type: "string" } } },
              }}
            />
          </AgentTools>
          <AgentOutput schema={schemaText} />
        </AgentContent>
      </Agent>
    </div>
  );
}

export const aiChatBDocs: Doc[] = [
  {
    id: "reasoning",
    group: GROUP,
    title: "Reasoning",
    intro:
      "A collapsible panel for the model's thinking. It stays open while `isStreaming` is true, closes when it ends, and reports how long the thinking took. The text is rendered as markdown with Streamdown.",
    sections: [
      {
        id: "streaming",
        title: "Streaming, then done",
        demo: <ReasoningDemo />,
        code: `<Reasoning isStreaming={streaming}>
  <ReasoningTrigger />
  <ReasoningContent>{text}</ReasoningContent>
</Reasoning>`,
      },
      {
        id: "static",
        title: "Finished, with a known duration",
        demo: <ReasoningDoneDemo />,
        code: `<Reasoning defaultOpen={false} duration={6}>
  <ReasoningTrigger />
  <ReasoningContent>{text}</ReasoningContent>
</Reasoning>`,
      },
    ],
    props: [
      {
        name: "Reasoning isStreaming",
        type: "boolean",
        fallback: "false",
        note: "True while the model thinks. When it turns false the panel closes and the duration is measured.",
      },
      {
        name: "Reasoning open / defaultOpen",
        type: "boolean",
        fallback: "true",
        note: "Controlled and initial open state.",
      },
      {
        name: "Reasoning onOpenChange",
        type: "(open: boolean) => void",
        note: "Fires on every change, including the automatic close.",
      },
      {
        name: "Reasoning duration",
        type: "number",
        note: "Seconds spent thinking. Measured from isStreaming when omitted.",
      },
      {
        name: "ReasoningTrigger getThinkingMessage",
        type: "(isStreaming, duration?) => ReactNode",
        note: "Replaces the label. Static tinted text stands in for the shimmer.",
      },
      { name: "ReasoningContent children", type: "string", note: "Markdown text." },
    ],
  },
  {
    id: "chain-of-thought",
    group: GROUP,
    title: "Chain of Thought",
    intro:
      "A step-by-step trace of how the model got to an answer. Each step shows an icon on a vertical rail, a label, an optional description and any extra content, such as search result badges.",
    sections: [
      {
        id: "basic",
        title: "Complete, active and pending steps",
        demo: <ChainDemo />,
        code: `<ChainOfThought defaultOpen>
  <ChainOfThoughtHeader />
  <ChainOfThoughtContent>
    <ChainOfThoughtStep icon={Search} label="Searching" status="complete">
      <ChainOfThoughtSearchResults>
        <ChainOfThoughtSearchResult>linkedin.com</ChainOfThoughtSearchResult>
      </ChainOfThoughtSearchResults>
    </ChainOfThoughtStep>
    <ChainOfThoughtStep label="Writing the summary" status="pending" />
  </ChainOfThoughtContent>
</ChainOfThought>`,
      },
    ],
    props: [
      {
        name: "ChainOfThought open / defaultOpen",
        type: "boolean",
        fallback: "false",
        note: "Controlled and initial open state.",
      },
      {
        name: "ChainOfThought onOpenChange",
        type: "(open: boolean) => void",
        note: "Fires when the header is toggled.",
      },
      {
        name: "ChainOfThoughtHeader children",
        type: "ReactNode",
        fallback: '"Chain of Thought"',
        note: "The header text.",
      },
      {
        name: "ChainOfThoughtStep icon",
        type: "ComponentType",
        fallback: "Dot",
        note: "Icon on the rail.",
      },
      { name: "ChainOfThoughtStep label", type: "string", note: "Main line of the step." },
      {
        name: "ChainOfThoughtStep description",
        type: "string",
        note: "Smaller text under the label.",
      },
      {
        name: "ChainOfThoughtStep status",
        type: '"complete" | "active" | "pending"',
        fallback: '"complete"',
        note: "Pending steps are dimmed; the active step gets an orange ring.",
      },
      {
        name: "ChainOfThoughtSearchResult",
        type: "Badge props",
        note: "A secondary badge for one result.",
      },
      {
        name: "ChainOfThoughtImage caption",
        type: "string",
        note: "Caption under an image frame.",
      },
    ],
  },
  {
    id: "sources",
    group: GROUP,
    title: "Sources",
    intro: 'A collapsed list of the pages an answer used. The trigger reads "Used N sources".',
    sections: [
      {
        id: "basic",
        title: "Source list",
        demo: <SourcesDemo />,
        code: `<Sources>
  <SourcesTrigger count={3} />
  <SourcesContent>
    <Source href="https://example.com" title="Team handbook" />
  </SourcesContent>
</Sources>`,
      },
    ],
    props: [
      { name: "Sources", type: "Collapsible props", note: "Root. Closed by default." },
      { name: "SourcesTrigger count", type: "number", note: "How many sources the list holds." },
      {
        name: "Source href / title",
        type: "anchor props",
        note: "Opens in a new tab. Pass children to replace the default icon and title.",
      },
    ],
  },
  {
    id: "inline-citation",
    group: GROUP,
    title: "Inline Citation",
    intro:
      "A small badge after a claim. Hovering or focusing it opens a card with the sources; with several sources a carousel steps through them.",
    sections: [
      {
        id: "basic",
        title: "Badge with a source carousel",
        demo: <CitationDemo />,
        code: `<InlineCitation>
  <InlineCitationText>since version 4.2</InlineCitationText>
  <InlineCitationCard>
    <InlineCitationCardTrigger sources={urls} />
    <InlineCitationCardBody>
      <InlineCitationCarousel>
        <InlineCitationCarouselHeader>
          <InlineCitationCarouselPrev />
          <InlineCitationCarouselIndex />
          <InlineCitationCarouselNext />
        </InlineCitationCarouselHeader>
        <InlineCitationCarouselContent>
          <InlineCitationCarouselItem>
            <InlineCitationSource title="Release notes" url="https://example.org" />
          </InlineCitationCarouselItem>
        </InlineCitationCarouselContent>
      </InlineCitationCarousel>
    </InlineCitationCardBody>
  </InlineCitationCard>
</InlineCitation>`,
      },
    ],
    props: [
      {
        name: "InlineCitationCardTrigger sources",
        type: "string[]",
        note: "URLs. The badge shows the first host and +N for the rest.",
      },
      {
        name: "InlineCitationCard",
        type: "HoverCard props",
        note: "Opens immediately on hover or focus.",
      },
      {
        name: "InlineCitationSource title / url / description",
        type: "string",
        note: "One source block inside a carousel item.",
      },
      {
        name: "InlineCitationCarouselIndex",
        type: "div",
        note: "Shows the current slide as 2/5. Pass children to replace it.",
      },
      { name: "InlineCitationQuote", type: "blockquote", note: "An excerpt from the source." },
    ],
  },
  {
    id: "plan",
    group: GROUP,
    title: "Plan",
    intro:
      "A card that proposes a plan before the agent starts. The body collapses, and a footer holds the decision buttons.",
    sections: [
      {
        id: "basic",
        title: "Plan card",
        demo: <PlanDemo />,
        code: `<Plan defaultOpen>
  <PlanHeader>
    <div>
      <PlanTitle>Migrate the settings page</PlanTitle>
      <PlanDescription>Three steps.</PlanDescription>
    </div>
    <PlanAction><PlanTrigger /></PlanAction>
  </PlanHeader>
  <PlanContent>…</PlanContent>
  <PlanFooter>…</PlanFooter>
</Plan>`,
      },
      {
        id: "streaming",
        title: "While streaming",
        demo: <PlanDemo streaming />,
        code: `<Plan isStreaming>…</Plan>`,
      },
    ],
    props: [
      {
        name: "Plan isStreaming",
        type: "boolean",
        fallback: "false",
        note: "Tints the title and description while the plan is written.",
      },
      { name: "Plan defaultOpen / open", type: "boolean", note: "Collapsible state." },
      {
        name: "PlanTrigger",
        type: "IconButton props",
        note: "The toggle button. Label defaults to Toggle plan.",
      },
    ],
  },
  {
    id: "task",
    group: GROUP,
    title: "Task",
    intro:
      "A collapsible group of work items, with file chips inline. Items sit on a rail under the trigger.",
    sections: [
      {
        id: "basic",
        title: "Task with files",
        demo: <TaskDemo />,
        code: `<Task defaultOpen>
  <TaskTrigger title="Found 3 files" />
  <TaskContent>
    <TaskItem>Reading <TaskItemFile>src/pages/Settings.tsx</TaskItemFile></TaskItem>
  </TaskContent>
</Task>`,
      },
    ],
    props: [
      { name: "Task defaultOpen", type: "boolean", fallback: "true", note: "Initial open state." },
      { name: "TaskTrigger title", type: "ReactNode", note: "The task name." },
    ],
  },
  {
    id: "queue",
    group: GROUP,
    title: "Queue",
    intro:
      "Pending and completed items in collapsible sections, with an indicator dot, optional description and a scrolling list.",
    sections: [
      {
        id: "basic",
        title: "Todo queue",
        demo: <QueueDemo />,
        code: `<Queue>
  <QueueSection>
    <QueueSectionTrigger>
      <QueueSectionLabel label="Pending" count={2} />
    </QueueSectionTrigger>
    <QueueSectionContent>
      <QueueList>
        <QueueItem>
          <QueueItemIndicator />
          <QueueItemContent>Update the API handlers</QueueItemContent>
        </QueueItem>
      </QueueList>
    </QueueSectionContent>
  </QueueSection>
</Queue>`,
      },
    ],
    props: [
      {
        name: "QueueSection defaultOpen",
        type: "boolean",
        fallback: "true",
        note: "Initial open state.",
      },
      {
        name: "QueueSectionLabel label / count / icon",
        type: "string / number / ReactNode",
        note: "Section heading.",
      },
      {
        name: "QueueItemIndicator completed",
        type: "boolean",
        fallback: "false",
        note: "Fills the dot with the done colour.",
      },
      {
        name: "QueueItemContent / QueueItemDescription completed",
        type: "boolean",
        fallback: "false",
        note: "Dims and strikes the text.",
      },
      {
        name: "QueueMessage, QueueTodo",
        type: "types",
        note: "Structural types for message and todo data.",
      },
    ],
  },
  {
    id: "checkpoint",
    group: GROUP,
    title: "Checkpoint",
    intro: "A marker between messages with a restore button. A rule fills the rest of the row.",
    sections: [
      {
        id: "basic",
        title: "Restore points",
        demo: <CheckpointDemo />,
        code: `<Checkpoint>
  <CheckpointIcon />
  <CheckpointTrigger tooltip="Restore the chat to this point" onClick={restore}>
    Draft 1
  </CheckpointTrigger>
</Checkpoint>`,
      },
    ],
    props: [
      {
        name: "CheckpointTrigger tooltip",
        type: "string",
        note: "Shown in a tooltip on hover and focus.",
      },
      {
        name: "CheckpointTrigger variant / size",
        type: "Button props",
        fallback: '"ghost" / "sm"',
        note: "Passed to Button.",
      },
    ],
  },
  {
    id: "confirmation",
    group: GROUP,
    title: "Confirmation",
    intro:
      "An alert that asks before a tool runs and then records the answer. Which child shows depends on `state` and `approval.approved`. It renders nothing while the tool input is still arriving.",
    sections: [
      {
        id: "basic",
        title: "Request, approve, reject",
        demo: <ConfirmationDemo />,
        code: `<Confirmation approval={part.approval} state={part.state}>
  <ConfirmationTitle>
    <ConfirmationRequest>Allow this tool to run?</ConfirmationRequest>
    <ConfirmationAccepted>You approved this tool call.</ConfirmationAccepted>
    <ConfirmationRejected>You rejected this tool call.</ConfirmationRejected>
  </ConfirmationTitle>
  <ConfirmationActions>
    <ConfirmationAction>Reject</ConfirmationAction>
    <ConfirmationAction variant="primary">Approve</ConfirmationAction>
  </ConfirmationActions>
</Confirmation>`,
      },
    ],
    props: [
      {
        name: "Confirmation approval",
        type: "{ id: string; approved?: boolean; reason?: string }",
        note: "The approval record of the tool part.",
      },
      {
        name: "Confirmation state",
        type: "ToolState",
        note: "The tool part state. Actions show only for approval-requested.",
      },
      { name: "ConfirmationAction", type: "Button props", note: "Defaults to size sm." },
    ],
  },
  {
    id: "context",
    group: GROUP,
    title: "Context",
    intro:
      "Token usage against the context window. The trigger is a ring with a percentage; the hover card breaks usage down. Costs come from the `pricing` you pass (USD per million tokens), so there is no price lookup.",
    sections: [
      {
        id: "basic",
        title: "Usage and cost",
        demo: <ContextDemo />,
        code: `<Context
  maxTokens={128000}
  usedTokens={42300}
  usage={{ inputTokens: 28000, outputTokens: 9300 }}
  pricing={{ input: 3, output: 15 }}
>
  <ContextTrigger />
  <ContextContent>
    <ContextContentHeader />
    <ContextContentBody>
      <ContextInputUsage />
      <ContextOutputUsage />
    </ContextContentBody>
    <ContextContentFooter />
  </ContextContent>
</Context>`,
      },
    ],
    props: [
      {
        name: "Context maxTokens / usedTokens",
        type: "number",
        note: "Window size and tokens used.",
      },
      {
        name: "Context usage",
        type: "{ inputTokens?, outputTokens?, reasoningTokens?, cachedInputTokens? }",
        note: "Breakdown shown in the body. Zero rows are hidden.",
      },
      {
        name: "Context pricing",
        type: "{ input?, output?, reasoning?, cachedInput? }",
        note: "USD per million tokens. Reasoning falls back to output, cached input to input.",
      },
      {
        name: "contextCost(usage, pricing)",
        type: "function",
        note: "Returns the per-type costs and the total.",
      },
    ],
  },
  {
    id: "tool",
    group: GROUP,
    title: "Tool",
    intro:
      "A collapsible card for one tool call. The header shows the tool name and a state badge; the body shows the input parameters and the result or error.",
    sections: [
      {
        id: "basic",
        title: "A finished call",
        demo: <ToolDemo />,
        code: `<Tool defaultOpen>
  <ToolHeader type="tool-fetch_weather_data" state="output-available" />
  <ToolContent>
    <ToolInput input={part.input} />
    <ToolOutput output={<Result />} errorText={part.errorText} />
  </ToolContent>
</Tool>`,
      },
      {
        id: "states",
        title: "All states",
        note: "input-streaming, input-available, approval-requested, approval-responded, output-available, output-error and output-denied.",
        demo: <ToolStatesDemo />,
        code: `<ToolHeader type="tool-search_docs" state="approval-requested" />`,
      },
    ],
    props: [
      {
        name: "ToolHeader type",
        type: '`tool-${string}` | "dynamic-tool"',
        note: "The name is read from the type, or from toolName for a dynamic tool.",
      },
      {
        name: "ToolHeader state",
        type: "ToolState",
        note: "Picks the badge: Pending, Running, Awaiting Approval, Responded, Completed, Error, Denied.",
      },
      {
        name: "ToolHeader title / toolName",
        type: "string",
        note: "Overrides the shown name / names a dynamic tool.",
      },
      { name: "ToolInput input", type: "unknown", note: "Shown as formatted JSON." },
      {
        name: "ToolOutput output / errorText",
        type: "ReactNode / string",
        note: "Renders nothing when both are empty.",
      },
    ],
  },
  {
    id: "agent",
    group: GROUP,
    title: "Agent",
    intro: "A card that describes an agent: its model, instructions, tools and output schema.",
    sections: [
      {
        id: "basic",
        title: "Agent configuration",
        demo: <AgentDemo />,
        code: `<Agent>
  <AgentHeader name="Release reviewer" model="anthropic/claude-sonnet-4-5" />
  <AgentContent>
    <AgentInstructions>Review the diff for breaking changes.</AgentInstructions>
    <AgentTools type="multiple">
      <AgentTool value="read_diff" tool={{ description: "Read a diff." }} />
    </AgentTools>
    <AgentOutput schema={schemaText} />
  </AgentContent>
</Agent>`,
      },
    ],
    props: [
      {
        name: "AgentHeader name / model",
        type: "string",
        note: "Agent name and an optional model badge.",
      },
      { name: "AgentInstructions children", type: "string", note: "The instruction text." },
      {
        name: "AgentTools",
        type: "Accordion props",
        fallback: 'type="multiple"',
        note: "Holds AgentTool items.",
      },
      {
        name: "AgentTool value / tool",
        type: "string / { description?, inputSchema? }",
        note: "value is the tool name and the accordion item id.",
      },
      { name: "AgentOutput schema", type: "string", note: "The output schema as source text." },
    ],
  },
];
