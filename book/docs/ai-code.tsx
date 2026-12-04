import { useState, type ReactNode } from "react";
import {
  Download,
  ExternalLink,
  FileCode2,
  Maximize2,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactClose,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
  Badge,
  Button,
  CodeBlock,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockFilename,
  CodeBlockHeader,
  CodeBlockLanguageSelector,
  CodeBlockLanguageSelectorContent,
  CodeBlockLanguageSelectorItem,
  CodeBlockLanguageSelectorTrigger,
  CodeBlockLanguageSelectorValue,
  CodeBlockTitle,
  Commit,
  CommitActions,
  CommitAuthor,
  CommitAuthorAvatar,
  CommitContent,
  CommitCopyButton,
  CommitFile,
  CommitFileAdditions,
  CommitFileChanges,
  CommitFileDeletions,
  CommitFileIcon,
  CommitFileInfo,
  CommitFilePath,
  CommitFileStatus,
  CommitFiles,
  CommitHash,
  CommitHeader,
  CommitInfo,
  CommitMessage,
  CommitMetadata,
  CommitSeparator,
  CommitTimestamp,
  EnvironmentVariable,
  EnvironmentVariableCopyButton,
  EnvironmentVariableGroup,
  EnvironmentVariableName,
  EnvironmentVariableRequired,
  EnvironmentVariableValue,
  EnvironmentVariables,
  EnvironmentVariablesContent,
  EnvironmentVariablesHeader,
  EnvironmentVariablesTitle,
  EnvironmentVariablesToggle,
  FileTree,
  FileTreeFile,
  FileTreeFolder,
  JSXPreview,
  JSXPreviewContent,
  JSXPreviewError,
  PackageInfo,
  PackageInfoChangeType,
  PackageInfoContent,
  PackageInfoDependencies,
  PackageInfoDependency,
  PackageInfoDescription,
  PackageInfoHeader,
  PackageInfoName,
  PackageInfoVersion,
  Sandbox,
  SandboxContent,
  SandboxHeader,
  SandboxTabContent,
  SandboxTabs,
  SandboxTabsBar,
  SandboxTabsList,
  SandboxTabsTrigger,
  SchemaDisplay,
  Snippet,
  SnippetAddon,
  SnippetCopyButton,
  SnippetInput,
  SnippetText,
  StackTrace,
  StackTraceActions,
  StackTraceContent,
  StackTraceCopyButton,
  StackTraceError,
  StackTraceErrorMessage,
  StackTraceErrorType,
  StackTraceExpandButton,
  StackTraceFrames,
  StackTraceHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Terminal,
  Test,
  TestError,
  TestErrorMessage,
  TestErrorStack,
  TestResults,
  TestResultsContent,
  TestResultsDuration,
  TestResultsHeader,
  TestResultsProgress,
  TestResultsSummary,
  TestSuite,
  TestSuiteContent,
  TestSuiteStats,
  WebPreview,
  WebPreviewBody,
  WebPreviewConsole,
  WebPreviewNavigation,
  WebPreviewNavigationButton,
  WebPreviewUrl,
  type SchemaParameter,
  type SchemaProperty,
  type WebPreviewLog,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const group = "AI Elements: Code";

const reactCode = `import { useState } from "react";

type CounterProps = { start?: number };

export function Counter({ start = 0 }: CounterProps) {
  const [count, setCount] = useState(start);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
`;

const pythonCode = `def moving_average(values, window):
    """Return the mean of each sliding window."""
    return [
        sum(values[i : i + window]) / window
        for i in range(len(values) - window + 1)
    ]
`;

const sqlCode = `SELECT customer_id, SUM(total) AS spend
FROM orders
WHERE created_at >= date('now', '-30 day')
GROUP BY customer_id
ORDER BY spend DESC
LIMIT 10;
`;

function Frame({ children, width = "100%" }: { children: ReactNode; width?: string }) {
  return <div style={{ width, maxWidth: "100%" }}>{children}</div>;
}

// ── Artifact ──────────────────────────────────────────────────────────────

function ArtifactDemo() {
  const [open, setOpen] = useState(true);
  if (!open) return <Button onClick={() => setOpen(true)}>Reopen artifact</Button>;
  return (
    <Frame width="40rem">
      <Artifact>
        <ArtifactHeader>
          <div>
            <ArtifactTitle>Counter.tsx</ArtifactTitle>
            <ArtifactDescription>Updated 2 minutes ago</ArtifactDescription>
          </div>
          <ArtifactActions>
            <ArtifactAction tooltip="Download" icon={Download} />
            <ArtifactAction tooltip="Open in new tab" icon={ExternalLink} />
            <ArtifactClose onClick={() => setOpen(false)} />
          </ArtifactActions>
        </ArtifactHeader>
        <ArtifactContent style={{ padding: 0 }}>
          <CodeBlock
            code={reactCode}
            language="tsx"
            showLineNumbers
            style={{ boxShadow: "none", borderRadius: 0 }}
          />
        </ArtifactContent>
      </Artifact>
    </Frame>
  );
}

// ── Code block ────────────────────────────────────────────────────────────

const samples = {
  tsx: { label: "TypeScript", code: reactCode, file: "Counter.tsx" },
  python: { label: "Python", code: pythonCode, file: "moving_average.py" },
  sql: { label: "SQL", code: sqlCode, file: "top_customers.sql" },
} as const;

function CodeBlockSwitcher() {
  const [language, setLanguage] = useState<keyof typeof samples>("tsx");
  const sample = samples[language];
  return (
    <Frame width="40rem">
      <CodeBlock code={sample.code} language={language} showLineNumbers>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCode2 aria-hidden="true" />
            <CodeBlockFilename>{sample.file}</CodeBlockFilename>
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockLanguageSelector
              value={language}
              onValueChange={(v) => setLanguage(v as keyof typeof samples)}
            >
              <CodeBlockLanguageSelectorTrigger aria-label="Language">
                <CodeBlockLanguageSelectorValue />
              </CodeBlockLanguageSelectorTrigger>
              <CodeBlockLanguageSelectorContent>
                {Object.entries(samples).map(([value, item]) => (
                  <CodeBlockLanguageSelectorItem key={value} value={value}>
                    {item.label}
                  </CodeBlockLanguageSelectorItem>
                ))}
              </CodeBlockLanguageSelectorContent>
            </CodeBlockLanguageSelector>
            <CodeBlockCopyButton />
          </CodeBlockActions>
        </CodeBlockHeader>
      </CodeBlock>
    </Frame>
  );
}

// ── Commit ────────────────────────────────────────────────────────────────

function CommitDemo() {
  const date = new Date(Date.now() - 1000 * 60 * 60 * 3);
  const hash = "8f3a2c1d9b7e";
  return (
    <Frame width="42rem">
      <Commit defaultOpen>
        <CommitHeader>
          <CommitAuthor>
            <CommitAuthorAvatar initials="MK" />
          </CommitAuthor>
          <CommitInfo>
            <CommitMessage>Fix retry loop when the token refresh fails</CommitMessage>
            <CommitMetadata>
              <CommitHash>{hash.slice(0, 7)}</CommitHash>
              <CommitSeparator />
              <CommitTimestamp date={date} />
            </CommitMetadata>
          </CommitInfo>
          <CommitActions>
            <CommitCopyButton hash={hash} />
          </CommitActions>
        </CommitHeader>
        <CommitContent>
          <CommitFiles>
            <CommitFile>
              <CommitFileInfo>
                <CommitFileStatus status="modified" />
                <CommitFileIcon />
                <CommitFilePath>src/auth/refresh.ts</CommitFilePath>
              </CommitFileInfo>
              <CommitFileChanges>
                <CommitFileAdditions count={14} />
                <CommitFileDeletions count={6} />
              </CommitFileChanges>
            </CommitFile>
            <CommitFile>
              <CommitFileInfo>
                <CommitFileStatus status="added" />
                <CommitFileIcon />
                <CommitFilePath>src/auth/refresh.test.ts</CommitFilePath>
              </CommitFileInfo>
              <CommitFileChanges>
                <CommitFileAdditions count={52} />
              </CommitFileChanges>
            </CommitFile>
            <CommitFile>
              <CommitFileInfo>
                <CommitFileStatus status="renamed" />
                <CommitFileIcon />
                <CommitFilePath>src/auth/backoff.ts</CommitFilePath>
              </CommitFileInfo>
            </CommitFile>
            <CommitFile>
              <CommitFileInfo>
                <CommitFileStatus status="deleted" />
                <CommitFileIcon />
                <CommitFilePath>src/auth/legacy-refresh.ts</CommitFilePath>
              </CommitFileInfo>
              <CommitFileChanges>
                <CommitFileDeletions count={88} />
              </CommitFileChanges>
            </CommitFile>
          </CommitFiles>
        </CommitContent>
      </Commit>
    </Frame>
  );
}

// ── Environment variables ─────────────────────────────────────────────────

const envVars = [
  { name: "DATABASE_URL", value: "postgres://app:s3cret@db.internal:5432/app", required: true },
  { name: "STRIPE_SECRET_KEY", value: "sk_test_51Hx0000000000000000", required: true },
  { name: "LOG_LEVEL", value: "info", required: false },
  { name: "FEATURE_FLAGS", value: "beta-search,new-billing", required: false },
];

function EnvDemo() {
  return (
    <Frame width="40rem">
      <EnvironmentVariables>
        <EnvironmentVariablesHeader>
          <EnvironmentVariablesTitle />
          <EnvironmentVariablesToggle />
        </EnvironmentVariablesHeader>
        <EnvironmentVariablesContent>
          {envVars.map((item) => (
            <EnvironmentVariable key={item.name} name={item.name} value={item.value}>
              <EnvironmentVariableGroup>
                <EnvironmentVariableName />
                {item.required ? <EnvironmentVariableRequired /> : null}
              </EnvironmentVariableGroup>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
                <EnvironmentVariableValue />
                <EnvironmentVariableCopyButton copyFormat="export" />
              </div>
            </EnvironmentVariable>
          ))}
        </EnvironmentVariablesContent>
      </EnvironmentVariables>
    </Frame>
  );
}

// ── File tree ─────────────────────────────────────────────────────────────

function FileTreeDemo({ selectable = false }: { selectable?: boolean }) {
  const [selected, setSelected] = useState<string | undefined>(
    selectable ? "src/index.ts" : undefined,
  );
  return (
    <Frame width="18rem">
      <FileTree
        defaultExpanded={new Set(["src", "src/components"])}
        selectedPath={selected}
        onSelect={setSelected}
        aria-label="Project files"
      >
        <FileTreeFolder path="src" name="src">
          <FileTreeFolder path="src/components" name="components">
            <FileTreeFile path="src/components/Button.tsx" name="Button.tsx" />
            <FileTreeFile path="src/components/Card.tsx" name="Card.tsx" />
          </FileTreeFolder>
          <FileTreeFolder path="src/lib" name="lib">
            <FileTreeFile path="src/lib/format.ts" name="format.ts" />
          </FileTreeFolder>
          <FileTreeFile path="src/index.ts" name="index.ts" />
        </FileTreeFolder>
        <FileTreeFile path="package.json" name="package.json" />
        <FileTreeFile path="README.md" name="README.md" />
      </FileTree>
      {selectable ? (
        <p className="vdc-label" style={{ marginTop: "0.75rem" }}>
          Selected: {selected ?? "none"}
        </p>
      ) : null}
    </Frame>
  );
}

// ── JSX preview ───────────────────────────────────────────────────────────

const jsxSample = `<section className="card" style="padding: 1rem; border: 1px solid currentColor; border-radius: 0.5rem">
  <h3>Order {orderId}</h3>
  <p>Hello, {user.name}. Your parcel is on the way.</p>
  <ul>
    <li>2 × Espresso beans</li>
    <li>1 × Hand grinder</li>
  </ul>
  <Pill>In transit</Pill>
  <button onClick={track}>Track parcel</button>
</section>`;

function Pill({ children }: { children?: ReactNode }) {
  return <Badge variant="secondary">{children}</Badge>;
}

function JsxDemo() {
  const [tracked, setTracked] = useState(false);
  const [streamed, setStreamed] = useState(160);
  return (
    <div style={{ display: "grid", gap: "1.5rem", width: "36rem", maxWidth: "100%" }}>
      <JSXPreview
        jsx={jsxSample}
        components={{ Pill }}
        bindings={{ orderId: "#4821", user: { name: "Mina" }, track: () => setTracked(true) }}
      >
        <JSXPreviewContent />
        <JSXPreviewError />
      </JSXPreview>
      <p className="vdc-label">
        {tracked ? "Track button clicked" : "Click the button in the preview"}
      </p>
      <div>
        <label className="vdc-label" htmlFor="jsx-stream">
          Streamed characters: {streamed}
        </label>
        <input
          id="jsx-stream"
          type="range"
          min={20}
          max={jsxSample.length}
          value={streamed}
          onChange={(event) => setStreamed(Number(event.target.value))}
          style={{ display: "block", width: "100%" }}
        />
        <JSXPreview
          jsx={jsxSample.slice(0, streamed)}
          isStreaming
          components={{ Pill }}
          bindings={{ orderId: "#4821", user: { name: "Mina" } }}
        >
          <JSXPreviewContent />
          <JSXPreviewError />
        </JSXPreview>
      </div>
    </div>
  );
}

function JsxErrorDemo() {
  return (
    <div style={{ width: "30rem", maxWidth: "100%" }}>
      <JSXPreview jsx={`<div><script>alert(1)</script></div>`}>
        <JSXPreviewContent />
        <JSXPreviewError />
      </JSXPreview>
    </div>
  );
}

// ── Package info ──────────────────────────────────────────────────────────

function PackageDemo() {
  return (
    <div style={{ display: "grid", gap: "1rem", width: "28rem", maxWidth: "100%" }}>
      <PackageInfo name="react-dom" currentVersion="18.3.1" newVersion="19.1.0" changeType="major">
        <PackageInfoHeader>
          <PackageInfoName />
          <PackageInfoChangeType />
        </PackageInfoHeader>
        <PackageInfoVersion />
        <PackageInfoDescription>
          Entry point to the DOM and server renderers for React.
        </PackageInfoDescription>
        <PackageInfoContent>
          <PackageInfoDependencies>
            <PackageInfoDependency name="react" version="^19.1.0" />
            <PackageInfoDependency name="scheduler" version="^0.26.0" />
          </PackageInfoDependencies>
        </PackageInfoContent>
      </PackageInfo>
      <PackageInfo name="zod" currentVersion="3.24.1" newVersion="3.24.4" changeType="patch" />
      <PackageInfo name="shiki" newVersion="4.6.0" changeType="added" />
      <PackageInfo name="moment" currentVersion="2.30.1" changeType="removed" />
    </div>
  );
}

// ── Sandbox ───────────────────────────────────────────────────────────────

const sandboxOutput = `Running 3 checks...
✓ parse input
✓ compute totals
✓ write report.csv
Done in 0.84s`;

function SandboxDemo() {
  return (
    <div style={{ display: "grid", gap: "1rem", width: "42rem", maxWidth: "100%" }}>
      <Sandbox>
        <SandboxHeader title="moving_average.py" state="output-available" />
        <SandboxContent>
          <SandboxTabs defaultValue="code">
            <SandboxTabsBar>
              <SandboxTabsList>
                <SandboxTabsTrigger value="code">Code</SandboxTabsTrigger>
                <SandboxTabsTrigger value="output">Output</SandboxTabsTrigger>
              </SandboxTabsList>
            </SandboxTabsBar>
            <SandboxTabContent value="code">
              <CodeBlock code={pythonCode} language="python" />
            </SandboxTabContent>
            <SandboxTabContent value="output">
              <CodeBlock code={sandboxOutput} language="log" />
            </SandboxTabContent>
          </SandboxTabs>
        </SandboxContent>
      </Sandbox>
      <Sandbox defaultOpen={false}>
        <SandboxHeader title="build_report.py" state="input-available" />
        <SandboxContent />
      </Sandbox>
      <Sandbox defaultOpen={false}>
        <SandboxHeader title="fetch_prices.py" state="output-error" />
        <SandboxContent />
      </Sandbox>
      <Sandbox defaultOpen={false}>
        <SandboxHeader title="draft.py" state="input-streaming" />
        <SandboxContent />
      </Sandbox>
    </div>
  );
}

// ── Schema display ────────────────────────────────────────────────────────

const orderParameters: SchemaParameter[] = [
  {
    name: "orderId",
    type: "string",
    required: true,
    location: "path",
    description: "The order to update.",
  },
  {
    name: "notify",
    type: "boolean",
    location: "query",
    description: "Email the customer about the change.",
  },
];

const orderBody: SchemaProperty[] = [
  { name: "status", type: "string", required: true, description: "One of pending, paid, shipped." },
  {
    name: "shipping",
    type: "object",
    properties: [
      { name: "carrier", type: "string", required: true },
      { name: "trackingNumber", type: "string" },
    ],
  },
  {
    name: "items",
    type: "array",
    items: {
      name: "item",
      type: "object",
      properties: [
        { name: "sku", type: "string", required: true },
        { name: "quantity", type: "integer" },
      ],
    },
  },
];

const orderResponse: SchemaProperty[] = [
  { name: "id", type: "string", required: true },
  { name: "status", type: "string", required: true },
  { name: "updatedAt", type: "string", description: "ISO 8601 timestamp." },
];

function SchemaDemo() {
  return (
    <div style={{ display: "grid", gap: "1rem", width: "44rem", maxWidth: "100%" }}>
      <SchemaDisplay
        method="PATCH"
        path="/orders/{orderId}"
        description="Update the status or shipping details of an order."
        parameters={orderParameters}
        requestBody={orderBody}
        responseBody={orderResponse}
      />
      <SchemaDisplay method="GET" path="/orders" description="List recent orders." />
      <SchemaDisplay method="DELETE" path="/orders/{orderId}" />
    </div>
  );
}

// ── Snippet ───────────────────────────────────────────────────────────────

function SnippetDemo() {
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "28rem", maxWidth: "100%" }}>
      <Snippet code="bun add @vendlinc/vdc">
        <SnippetAddon>
          <SnippetText>$</SnippetText>
        </SnippetAddon>
        <SnippetInput />
        <SnippetCopyButton />
      </Snippet>
      <Snippet code="npx shadcn@latest add button">
        <SnippetInput />
        <SnippetCopyButton />
      </Snippet>
    </div>
  );
}

// ── Stack trace ───────────────────────────────────────────────────────────

const trace = `TypeError: Cannot read properties of undefined (reading 'map')
    at renderItems (/app/src/components/List.tsx:42:18)
    at List (/app/src/components/List.tsx:30:10)
    at renderWithHooks (/app/node_modules/react-dom/cjs/react-dom.development.js:15486:18)
    at mountIndeterminateComponent (/app/node_modules/react-dom/cjs/react-dom.development.js:20103:13)
    at processTicksAndRejections (node:internal/process/task_queues:95:5)
    at main (/app/src/index.ts:12:3)`;

function StackTraceDemo({
  hideInternal = false,
  defaultOpen = true,
}: {
  hideInternal?: boolean;
  defaultOpen?: boolean;
}) {
  const [clicked, setClicked] = useState("");
  return (
    <div style={{ width: "44rem", maxWidth: "100%" }}>
      <StackTrace
        trace={trace}
        defaultOpen={defaultOpen}
        onFilePathClick={(path, line, column) => setClicked(`${path}:${line}:${column}`)}
      >
        <StackTraceHeader>
          <StackTraceError>
            <StackTraceErrorType />
            <StackTraceErrorMessage />
          </StackTraceError>
          <StackTraceActions>
            <StackTraceCopyButton />
            <StackTraceExpandButton />
          </StackTraceActions>
        </StackTraceHeader>
        <StackTraceContent>
          <StackTraceFrames showInternalFrames={!hideInternal} />
        </StackTraceContent>
      </StackTrace>
      {clicked ? (
        <p className="vdc-label" style={{ marginTop: "0.75rem" }}>
          Opened {clicked}
        </p>
      ) : null}
    </div>
  );
}

// ── Terminal ──────────────────────────────────────────────────────────────

const terminalOutput = [
  "\u001b[1m$ bun run test\u001b[0m",
  "\u001b[90mrunning 12 tests\u001b[0m",
  "\u001b[32m✓\u001b[0m parses a quoted attribute",
  "\u001b[32m✓\u001b[0m closes unfinished tags while streaming",
  "\u001b[31m✗\u001b[0m rejects <script> elements",
  "\u001b[33mwarn\u001b[0m 1 test took longer than 200ms",
  "",
  "\u001b[1m11 passed\u001b[0m, \u001b[31m1 failed\u001b[0m",
].join("\n");

function TerminalDemo() {
  const [output, setOutput] = useState(terminalOutput);
  const [streaming, setStreaming] = useState(false);
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "40rem", maxWidth: "100%" }}>
      <Terminal output={output} isStreaming={streaming} onClear={() => setOutput("")} />
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            setOutput(
              (o) =>
                `${o}\n\u001b[32m✓\u001b[0m another line at ${new Date().toLocaleTimeString("en-GB")}`,
            )
          }
        >
          Append line
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setStreaming(!streaming)}
          aria-pressed={streaming}
        >
          {streaming ? "Stop streaming" : "Mark as streaming"}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setOutput(terminalOutput)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

// ── Test results ──────────────────────────────────────────────────────────

function TestResultsDemo() {
  return (
    <div style={{ width: "44rem", maxWidth: "100%" }}>
      <TestResults summary={{ passed: 6, failed: 1, skipped: 1, total: 9, duration: 1420 }}>
        <TestResultsHeader>
          <TestResultsSummary />
          <TestResultsDuration />
        </TestResultsHeader>
        <TestResultsProgress />
        <TestResultsContent>
          <TestSuite name="parser" status="passed" defaultOpen>
            <TestSuiteContent>
              <Test name="parses a quoted attribute" status="passed" duration={4} />
              <Test name="decodes entities" status="passed" duration={2} />
              <Test name="closes unfinished tags" status="passed" duration={7} />
            </TestSuiteContent>
          </TestSuite>
          <TestSuite name="sanitizer" status="failed" defaultOpen>
            <TestSuiteContent>
              <Test name="drops javascript: URLs" status="passed" duration={3} />
              <Test name="rejects script elements" status="failed" duration={12}>
                <TestError>
                  <TestErrorMessage>
                    Expected the preview to throw, but it rendered an empty div.
                  </TestErrorMessage>
                  <TestErrorStack>{`at sanitizer.test.ts:31:7\nat runTest (vitest/runner.js:212:11)`}</TestErrorStack>
                </TestError>
              </Test>
              <Test name="keeps data-* attributes" status="skipped" />
            </TestSuiteContent>
          </TestSuite>
          <TestSuite name="render" status="running">
            <TestSuiteContent>
              <Test name="renders nested components" status="running" />
              <Test name="reads bindings by path" status="passed" duration={5} />
              <Test name="ignores prototype keys" status="passed" duration={2} />
            </TestSuiteContent>
          </TestSuite>
        </TestResultsContent>
      </TestResults>
    </div>
  );
}

function TestSuiteStatsExample() {
  return <TestSuiteStats passed={3} failed={1} skipped={1} />;
}

// ── Web preview ───────────────────────────────────────────────────────────

const pageDoc = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="color-scheme" content="light dark">
<style>
  body { font: 16px system-ui, sans-serif; margin: 0; padding: 2rem; color: CanvasText; background: Canvas; }
  h1 { margin: 0 0 .5rem; font-size: 1.5rem; }
  p { margin: 0 0 1rem; opacity: .7; }
  button { font: inherit; padding: .5rem 1rem; border-radius: .5rem; border: 1px solid currentColor; background: transparent; color: inherit; }
</style></head>
<body>
  <h1>Welcome back</h1>
  <p>This page is served from a <code>srcDoc</code> string, with no network.</p>
  <button id="b">Count clicks: 0</button>
  <script>
    var n = 0;
    document.getElementById("b").onclick = function () { n++; this.textContent = "Count clicks: " + n; };
  </script>
</body></html>`;

function WebPreviewDemo() {
  const [url, setUrl] = useState("preview://welcome");
  const logs: WebPreviewLog[] = [
    { level: "log", message: "Page loaded", timestamp: new Date(Date.now() - 4000) },
    { level: "warn", message: "Image has no alt text", timestamp: new Date(Date.now() - 3000) },
    {
      level: "error",
      message: "Failed to load /api/me (blocked)",
      timestamp: new Date(Date.now() - 1000),
    },
  ];
  return (
    <div style={{ width: "44rem", maxWidth: "100%", height: "24rem" }}>
      <WebPreview defaultUrl={url} onUrlChange={setUrl} style={{ height: "100%" }}>
        <WebPreviewNavigation>
          <WebPreviewNavigationButton tooltip="Back" icon={ArrowLeft} disabled />
          <WebPreviewNavigationButton tooltip="Forward" icon={ArrowRight} disabled />
          <WebPreviewNavigationButton tooltip="Reload" icon={RefreshCw} />
          <WebPreviewUrl />
          <WebPreviewNavigationButton tooltip="Full screen" icon={Maximize2} />
        </WebPreviewNavigation>
        <WebPreviewBody srcDoc={pageDoc} />
        <WebPreviewConsole logs={logs} />
      </WebPreview>
    </div>
  );
}

// ── IDE example ───────────────────────────────────────────────────────────

const files: Record<string, { language: string; code: string }> = {
  "src/index.ts": {
    language: "ts",
    code: `import { render } from "./render";\nimport { formatPrice } from "./lib/format";\n\nrender(document.getElementById("root")!, {\n  price: formatPrice(1999),\n});\n`,
  },
  "src/lib/format.ts": {
    language: "ts",
    code: `const usd = new Intl.NumberFormat("en-US", {\n  style: "currency",\n  currency: "USD",\n});\n\nexport function formatPrice(cents: number) {\n  return usd.format(cents / 100);\n}\n`,
  },
  "src/components/Card.tsx": { language: "tsx", code: reactCode },
  "package.json": {
    language: "json",
    code: `{\n  "name": "demo-shop",\n  "scripts": { "dev": "vite", "test": "vitest run" },\n  "dependencies": { "react": "^19.1.0" }\n}\n`,
  },
};

const ideTerminal = [
  "\u001b[1m$ bun run test\u001b[0m",
  "\u001b[32m✓\u001b[0m src/lib/format.test.ts (3 tests)",
  "\u001b[32m✓\u001b[0m src/components/Card.test.tsx (2 tests)",
  "",
  "\u001b[1m5 passed\u001b[0m in 0.62s",
].join("\n");

function IdeDemo() {
  const [selected, setSelected] = useState("src/index.ts");
  const [openFiles, setOpenFiles] = useState(["src/index.ts"]);
  const open = (path: string) => {
    if (!files[path]) return;
    setSelected(path);
    setOpenFiles((current) => (current.includes(path) ? current : [...current, path]));
  };
  const file = files[selected];
  return (
    <div
      className="vdc-solid-2"
      style={{
        display: "grid",
        gridTemplateColumns: "15rem minmax(0, 1fr)",
        width: "60rem",
        maxWidth: "100%",
        height: "30rem",
        overflow: "hidden",
        borderRadius: "var(--radius-3)",
      }}
    >
      <div
        style={{
          padding: "0.75rem",
          borderInlineEnd: "1px solid var(--line-1)",
          background: "var(--bg-2)",
          overflow: "auto",
        }}
      >
        <p className="vdc-label" style={{ margin: "0 0 0.5rem 0.5rem" }}>
          Explorer
        </p>
        <FileTree
          aria-label="Project files"
          defaultExpanded={new Set(["src", "src/lib", "src/components"])}
          selectedPath={selected}
          onSelect={open}
        >
          <FileTreeFolder path="src" name="src">
            <FileTreeFolder path="src/components" name="components">
              <FileTreeFile path="src/components/Card.tsx" name="Card.tsx" />
            </FileTreeFolder>
            <FileTreeFolder path="src/lib" name="lib">
              <FileTreeFile path="src/lib/format.ts" name="format.ts" />
            </FileTreeFolder>
            <FileTreeFile path="src/index.ts" name="index.ts" />
          </FileTreeFolder>
          <FileTreeFile path="package.json" name="package.json" />
        </FileTree>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateRows: "minmax(0, 1fr) auto",
          minHeight: 0,
          minWidth: 0,
        }}
      >
        <Tabs
          value={selected}
          onValueChange={setSelected}
          style={{ gap: 0, minHeight: 0, minWidth: 0 }}
        >
          <TabsList
            variant="line"
            style={{
              alignSelf: "stretch",
              padding: "0 0.5rem",
              borderBottom: "1px solid var(--line-1)",
              overflowX: "auto",
            }}
          >
            {openFiles.map((path) => (
              <TabsTrigger key={path} value={path}>
                {path.split("/").pop()}
              </TabsTrigger>
            ))}
          </TabsList>
          {openFiles.map((path) => (
            <TabsContent key={path} value={path} style={{ minHeight: 0, overflow: "auto" }}>
              <CodeBlock
                code={files[path]!.code}
                language={files[path]!.language}
                showLineNumbers
                style={{ boxShadow: "none", borderRadius: 0 }}
              >
                <CodeBlockHeader>
                  <CodeBlockTitle>
                    <CodeBlockFilename>{path}</CodeBlockFilename>
                  </CodeBlockTitle>
                  <CodeBlockActions>
                    <CodeBlockCopyButton />
                  </CodeBlockActions>
                </CodeBlockHeader>
              </CodeBlock>
            </TabsContent>
          ))}
        </Tabs>
        <div style={{ borderTop: "1px solid var(--line-1)" }}>
          <Terminal
            output={ideTerminal}
            style={{ borderRadius: 0, boxShadow: "var(--shadow-inset)" }}
          />
        </div>
      </div>
      <span className="vdc-sr-only">{file ? `Editing ${selected}` : ""}</span>
    </div>
  );
}

// ── Docs ──────────────────────────────────────────────────────────────────

export const aiCodeDocs: Doc[] = [
  {
    id: "artifact",
    group,
    title: "Artifact",
    intro:
      "A framed panel for generated content: a document, a page or a snippet. A header holds the title and actions; the content scrolls on its own.",
    sections: [
      {
        id: "with-code",
        title: "With code",
        demo: <ArtifactDemo />,
        code: `<Artifact>
  <ArtifactHeader>
    <div>
      <ArtifactTitle>Counter.tsx</ArtifactTitle>
      <ArtifactDescription>Updated 2 minutes ago</ArtifactDescription>
    </div>
    <ArtifactActions>
      <ArtifactAction tooltip="Download" icon={Download} />
      <ArtifactClose onClick={close} />
    </ArtifactActions>
  </ArtifactHeader>
  <ArtifactContent>
    <CodeBlock code={code} language="tsx" />
  </ArtifactContent>
</Artifact>`,
      },
    ],
    props: [
      { name: "Artifact", type: "ComponentProps<'div'>", note: "The raised frame." },
      {
        name: "ArtifactHeader",
        type: "ComponentProps<'div'>",
        note: "Title row with a tinted base and a hairline underneath.",
      },
      { name: "ArtifactTitle", type: "ComponentProps<'p'>", note: "Heading text." },
      {
        name: "ArtifactDescription",
        type: "ComponentProps<'p'>",
        note: "Secondary line under the title.",
      },
      {
        name: "ArtifactActions",
        type: "ComponentProps<'div'>",
        note: "Pushes its buttons to the end of the header.",
      },
      {
        name: "ArtifactAction · tooltip",
        type: "string",
        note: "Tooltip text on hover and focus.",
      },
      {
        name: "ArtifactAction · label",
        type: "string",
        fallback: "tooltip",
        note: "Screen reader name.",
      },
      {
        name: "ArtifactAction · icon",
        type: "ComponentType",
        note: "An icon component such as one from lucide-react. Children work too.",
      },
      {
        name: "ArtifactClose · label",
        type: "string",
        fallback: "Close",
        note: "Screen reader name. Other props go to IconButton.",
      },
      {
        name: "ArtifactContent",
        type: "ComponentProps<'div'>",
        note: "Scrolling body with padding.",
      },
    ],
  },
  {
    id: "code-block",
    group,
    title: "Code Block",
    intro:
      "Syntax-highlighted code with a header, copy button, optional line numbers and a language selector. Shiki loads on first use. Both theme palettes are on every token, so the book's light and dark switch needs no re-highlighting. Until Shiki is ready the code shows as plain text.",
    sections: [
      {
        id: "language",
        title: "Language selector",
        demo: <CodeBlockSwitcher />,
        code: `<CodeBlock code={sample.code} language={language} showLineNumbers>
  <CodeBlockHeader>
    <CodeBlockTitle>
      <FileCode2 />
      <CodeBlockFilename>{sample.file}</CodeBlockFilename>
    </CodeBlockTitle>
    <CodeBlockActions>
      <CodeBlockLanguageSelector value={language} onValueChange={setLanguage}>
        <CodeBlockLanguageSelectorTrigger>
          <CodeBlockLanguageSelectorValue />
        </CodeBlockLanguageSelectorTrigger>
        <CodeBlockLanguageSelectorContent>
          <CodeBlockLanguageSelectorItem value="tsx">TypeScript</CodeBlockLanguageSelectorItem>
        </CodeBlockLanguageSelectorContent>
      </CodeBlockLanguageSelector>
      <CodeBlockCopyButton />
    </CodeBlockActions>
  </CodeBlockHeader>
</CodeBlock>`,
      },
      {
        id: "plain",
        title: "Without header",
        demo: (
          <Frame width="36rem">
            <CodeBlock code={pythonCode} language="python" />
          </Frame>
        ),
        code: `<CodeBlock code={code} language="python" />`,
      },
      {
        id: "highlight",
        title: "The highlight helper",
        note: "`highlight(code, language)` returns lines of tokens, each with `--shiki-light` and `--shiki-dark` variables in `style`. `useHighlight` wraps it for components. Other groups can render tokens with the `vdc-code-token` class.",
        demo: <span className="vdc-label">highlight(code, "tsx") → HighlightedLine[]</span>,
        code: `import { highlight, useHighlight } from "@vendlinc/vdc";

const lines = await highlight("const a = 1;", "ts");
// lines[0][0] → { content: "const", style: { "--shiki-light": "...", "--shiki-dark": "..." } }

const lines = useHighlight(code, "tsx"); // plain lines first, then coloured`,
      },
    ],
    props: [
      { name: "CodeBlock · code", type: "string", note: "Source text." },
      {
        name: "CodeBlock · language",
        type: "string",
        note: "A Shiki language id. Unknown ids render as plain text.",
      },
      {
        name: "CodeBlock · showLineNumbers",
        type: "boolean",
        fallback: "false",
        note: "Numbers come from CSS counters, so copying skips them.",
      },
      {
        name: "CodeBlockHeader / Title / Filename / Actions",
        type: "ComponentProps",
        note: "Header row parts.",
      },
      {
        name: "CodeBlockCopyButton · timeout",
        type: "number",
        fallback: "2000",
        note: "How long the copied state shows, in ms.",
      },
      {
        name: "CodeBlockCopyButton · onCopy / onError",
        type: "() => void / (error: Error) => void",
        note: "Result callbacks.",
      },
      {
        name: "CodeBlockLanguageSelector*",
        type: "Select parts",
        note: "Re-exports of Select with a small trigger. Root takes `value` and `onValueChange`.",
      },
      {
        name: "CodeBlockContent",
        type: "{ code; language; showLineNumbers }",
        note: "The highlighted lines alone, for custom layouts.",
      },
      {
        name: "CodeBlockContainer",
        type: "ComponentProps<'div'>",
        note: "The frame used by CodeBlock.",
      },
    ],
  },
  {
    id: "commit",
    group,
    title: "Commit",
    intro:
      "A commit summary with author, hash, time and a collapsible list of changed files. A click on the row toggles the list; the chevron button is the keyboard path.",
    sections: [
      {
        id: "default",
        title: "With file list",
        note: "File status is a letter plus colour: A added, M modified, D deleted, R renamed.",
        demo: <CommitDemo />,
        code: `<Commit defaultOpen>
  <CommitHeader>
    <CommitAuthor><CommitAuthorAvatar initials="MK" /></CommitAuthor>
    <CommitInfo>
      <CommitMessage>Fix retry loop when the token refresh fails</CommitMessage>
      <CommitMetadata>
        <CommitHash>8f3a2c1</CommitHash>
        <CommitSeparator />
        <CommitTimestamp date={date} />
      </CommitMetadata>
    </CommitInfo>
    <CommitActions><CommitCopyButton hash="8f3a2c1d9b7e" /></CommitActions>
  </CommitHeader>
  <CommitContent>
    <CommitFiles>
      <CommitFile>
        <CommitFileInfo>
          <CommitFileStatus status="modified" />
          <CommitFileIcon />
          <CommitFilePath>src/auth/refresh.ts</CommitFilePath>
        </CommitFileInfo>
        <CommitFileChanges>
          <CommitFileAdditions count={14} />
          <CommitFileDeletions count={6} />
        </CommitFileChanges>
      </CommitFile>
    </CommitFiles>
  </CommitContent>
</Commit>`,
      },
    ],
    props: [
      {
        name: "Commit · open / defaultOpen / onOpenChange",
        type: "boolean / boolean / (open: boolean) => void",
        fallback: "false",
        note: "Open state of the file list.",
      },
      {
        name: "CommitAuthorAvatar · initials",
        type: "string",
        note: "Required. Shown in an avatar.",
      },
      {
        name: "CommitTimestamp · date",
        type: "Date",
        note: "Required. Shows relative time unless children are given.",
      },
      {
        name: "CommitSeparator",
        type: "ReactNode",
        fallback: "•",
        note: "Separator between metadata items.",
      },
      { name: "CommitCopyButton · hash", type: "string", note: "Required. The text to copy." },
      {
        name: "CommitCopyButton · timeout / onCopy / onError",
        type: "number / () => void / (error: Error) => void",
        fallback: "2000",
        note: "Copy feedback.",
      },
      {
        name: "CommitFileStatus · status",
        type: '"added" | "modified" | "deleted" | "renamed"',
        note: "Required. Sets the letter and colour.",
      },
      {
        name: "CommitFileAdditions / Deletions · count",
        type: "number",
        note: "Required. Renders nothing when 0.",
      },
      {
        name: "CommitHeader / Info / Message / Metadata / Hash / Content / Files / File / FileInfo / FileIcon / FilePath / FileChanges",
        type: "ComponentProps",
        note: "Layout parts that take native props.",
      },
    ],
  },
  {
    id: "environment-variables",
    group,
    title: "Environment Variables",
    intro:
      'A list of variables with values masked until the switch is on. Each row can copy its value, its name or an `export NAME="value"` line.',
    sections: [
      {
        id: "default",
        title: "Masked values",
        demo: <EnvDemo />,
        code: `<EnvironmentVariables>
  <EnvironmentVariablesHeader>
    <EnvironmentVariablesTitle />
    <EnvironmentVariablesToggle />
  </EnvironmentVariablesHeader>
  <EnvironmentVariablesContent>
    <EnvironmentVariable name="DATABASE_URL" value="postgres://…">
      <EnvironmentVariableGroup>
        <EnvironmentVariableName />
        <EnvironmentVariableRequired />
      </EnvironmentVariableGroup>
      <EnvironmentVariableValue />
      <EnvironmentVariableCopyButton copyFormat="export" />
    </EnvironmentVariable>
  </EnvironmentVariablesContent>
</EnvironmentVariables>`,
      },
    ],
    props: [
      {
        name: "EnvironmentVariables · showValues",
        type: "boolean",
        note: "Controlled visibility.",
      },
      {
        name: "EnvironmentVariables · defaultShowValues",
        type: "boolean",
        fallback: "false",
        note: "Initial visibility.",
      },
      {
        name: "EnvironmentVariables · onShowValuesChange",
        type: "(show: boolean) => void",
        note: "Called when the switch flips.",
      },
      {
        name: "EnvironmentVariable · name / value",
        type: "string",
        note: "Required. Name and secret value.",
      },
      {
        name: "EnvironmentVariableCopyButton · copyFormat",
        type: '"name" | "value" | "export"',
        fallback: "value",
        note: "What to copy.",
      },
      {
        name: "EnvironmentVariableCopyButton · timeout / onCopy / onError",
        type: "number / () => void / (error: Error) => void",
        fallback: "2000",
        note: "Copy feedback.",
      },
      {
        name: "EnvironmentVariablesTitle",
        type: "ReactNode",
        fallback: "Environment Variables",
        note: "Heading text.",
      },
      {
        name: "EnvironmentVariableRequired",
        type: "ReactNode",
        fallback: "Required",
        note: "Badge text.",
      },
    ],
  },
  {
    id: "file-tree",
    group,
    title: "File Tree",
    intro:
      "A file and folder list with expandable folders and a selected row. Arrow keys move between rows, Right and Left open and close folders, Home and End jump to the ends.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <FileTreeDemo />,
        code: `<FileTree defaultExpanded={new Set(["src"])}>
  <FileTreeFolder path="src" name="src">
    <FileTreeFile path="src/index.ts" name="index.ts" />
  </FileTreeFolder>
  <FileTreeFile path="package.json" name="package.json" />
</FileTree>`,
      },
      {
        id: "selection",
        title: "With selection",
        demo: <FileTreeDemo selectable />,
        code: `const [selected, setSelected] = useState("src/index.ts");

<FileTree selectedPath={selected} onSelect={setSelected}>
  …
</FileTree>`,
      },
    ],
    props: [
      {
        name: "FileTree · expanded",
        type: "Set<string>",
        note: "Controlled set of open folder paths.",
      },
      {
        name: "FileTree · defaultExpanded",
        type: "Set<string>",
        fallback: "new Set()",
        note: "Initially open folders.",
      },
      { name: "FileTree · selectedPath", type: "string", note: "The selected file or folder." },
      {
        name: "FileTree · onSelect",
        type: "(path: string) => void",
        note: "Called when a row is clicked.",
      },
      {
        name: "FileTree · onExpandedChange",
        type: "(expanded: Set<string>) => void",
        note: "Called when a folder opens or closes.",
      },
      {
        name: "FileTreeFolder · path / name",
        type: "string",
        note: "Required. Unique path and label.",
      },
      {
        name: "FileTreeFile · path / name",
        type: "string",
        note: "Required. Unique path and label.",
      },
      { name: "FileTreeFile · icon", type: "ReactNode", note: "Replaces the file icon." },
      {
        name: "FileTreeIcon / FileTreeName / FileTreeActions",
        type: "ComponentProps<'span'>",
        note: "Row parts. Actions stop click propagation.",
      },
    ],
  },
  {
    id: "jsx-preview",
    group,
    title: "JSX Preview",
    intro:
      "Renders a JSX string, including a half-written stream. It does not use react-jsx-parser. A small built-in parser reads a restricted subset and renders it with createElement. Nothing is evaluated: no eval, no Function, no JavaScript expressions.",
    sections: [
      {
        id: "default",
        title: "Components, bindings and streaming",
        note: "Supported: allow-listed HTML tags, fragments, PascalCase names from `components`, attributes as strings, literals or `{name}` lookups in `bindings`, `{user.name}` children, `style` strings, and function bindings as event handlers. Script, style, iframe, string event handlers and `javascript:` URLs are rejected or dropped. Drag the slider to see unfinished tags close themselves.",
        demo: <JsxDemo />,
        code: `<JSXPreview
  jsx={source}
  components={{ Pill }}
  bindings={{ orderId: "#4821", user: { name: "Mina" }, track }}
  isStreaming={streaming}
  onError={(error) => console.warn(error)}
>
  <JSXPreviewContent />
  <JSXPreviewError />
</JSXPreview>`,
      },
      {
        id: "error",
        title: "Rejected markup",
        demo: <JsxErrorDemo />,
        code: `<JSXPreview jsx="<div><script>alert(1)</script></div>">
  <JSXPreviewContent />
  <JSXPreviewError />
</JSXPreview>`,
      },
    ],
    props: [
      { name: "JSXPreview · jsx", type: "string", note: "Required. The markup." },
      {
        name: "JSXPreview · isStreaming",
        type: "boolean",
        fallback: "false",
        note: "Closes unfinished tags and drops a cut-off tag at the end.",
      },
      {
        name: "JSXPreview · components",
        type: "Record<string, ComponentType>",
        note: "Components usable by name.",
      },
      {
        name: "JSXPreview · bindings",
        type: "Record<string, unknown>",
        note: "Values and functions the markup can read by name or dotted path.",
      },
      {
        name: "JSXPreview · onError",
        type: "(error: Error) => void",
        note: "Called when parsing or rendering fails.",
      },
      { name: "JSXPreviewContent", type: "ComponentProps<'div'>", note: "The rendered output." },
      {
        name: "JSXPreviewError · children",
        type: "ReactNode | ((error: Error) => ReactNode)",
        note: "Custom error content. Defaults to the message.",
      },
    ],
  },
  {
    id: "package-info",
    group,
    title: "Package Info",
    intro:
      "A dependency card with a version change, a change-type tag and an optional dependency list. With no children it shows the name and tag.",
    sections: [
      {
        id: "default",
        title: "Change types",
        note: "Major is red, patch and added are green, minor is neutral, removed is struck through. The word is always shown, so colour is a second cue.",
        demo: <PackageDemo />,
        code: `<PackageInfo name="react-dom" currentVersion="18.3.1" newVersion="19.1.0" changeType="major">
  <PackageInfoHeader>
    <PackageInfoName />
    <PackageInfoChangeType />
  </PackageInfoHeader>
  <PackageInfoVersion />
  <PackageInfoDescription>Entry point to the DOM and server renderers for React.</PackageInfoDescription>
  <PackageInfoContent>
    <PackageInfoDependencies>
      <PackageInfoDependency name="react" version="^19.1.0" />
    </PackageInfoDependencies>
  </PackageInfoContent>
</PackageInfo>`,
      },
    ],
    props: [
      { name: "PackageInfo · name", type: "string", note: "Required. Package name." },
      {
        name: "PackageInfo · currentVersion / newVersion",
        type: "string",
        note: "Shown as a transition when both are set.",
      },
      {
        name: "PackageInfo · changeType",
        type: '"major" | "minor" | "patch" | "added" | "removed"',
        note: "Tag text and colour.",
      },
      { name: "PackageInfoDependency · name / version", type: "string", note: "Name is required." },
      {
        name: "PackageInfoName / ChangeType / Version",
        type: "ReactNode",
        note: "Children replace the value from context.",
      },
    ],
  },
  {
    id: "sandbox",
    group,
    title: "Sandbox",
    intro:
      "A collapsible frame for generated code and its output, with a status chip in the header. Open by default.",
    sections: [
      {
        id: "default",
        title: "States and tabs",
        note: "States: input-streaming (Pending, hollow dot), input-available (Running, orange dot), output-available (Completed), output-error (Error). The type is defined here, so no `ai` import is needed.",
        demo: <SandboxDemo />,
        code: `<Sandbox>
  <SandboxHeader title="moving_average.py" state="output-available" />
  <SandboxContent>
    <SandboxTabs defaultValue="code">
      <SandboxTabsBar>
        <SandboxTabsList>
          <SandboxTabsTrigger value="code">Code</SandboxTabsTrigger>
          <SandboxTabsTrigger value="output">Output</SandboxTabsTrigger>
        </SandboxTabsList>
      </SandboxTabsBar>
      <SandboxTabContent value="code">
        <CodeBlock code={code} language="python" />
      </SandboxTabContent>
    </SandboxTabs>
  </SandboxContent>
</Sandbox>`,
      },
    ],
    props: [
      {
        name: "Sandbox",
        type: "Collapsible props",
        fallback: "defaultOpen",
        note: "Open by default. Takes `open` and `onOpenChange`.",
      },
      { name: "SandboxHeader · title", type: "string", note: "Usually a file name." },
      {
        name: "SandboxHeader · state",
        type: "SandboxState",
        note: "Required. Sets the status chip.",
      },
      {
        name: "SandboxContent / SandboxTabsBar / SandboxTabContent",
        type: "ComponentProps",
        note: "Layout parts.",
      },
      {
        name: "SandboxTabs / SandboxTabsList / SandboxTabsTrigger",
        type: "Tabs parts",
        note: "Thin wrappers over Tabs; the list uses the line variant.",
      },
    ],
  },
  {
    id: "schema-display",
    group,
    title: "Schema Display",
    intro:
      "REST endpoint documentation: method, path with highlighted parameters, parameters, and nested request and response bodies. Pass data for a full layout, or compose the parts.",
    sections: [
      {
        id: "default",
        title: "Endpoint with bodies",
        note: "Every method shows its name, so colour is a second cue. GET is green and DELETE is red; the others stay neutral because the palette has no yellow, blue or orange for text.",
        demo: <SchemaDemo />,
        code: `<SchemaDisplay
  method="PATCH"
  path="/orders/{orderId}"
  description="Update the status or shipping details of an order."
  parameters={[{ name: "orderId", type: "string", required: true, location: "path" }]}
  requestBody={[{ name: "status", type: "string", required: true }]}
  responseBody={[{ name: "id", type: "string", required: true }]}
/>`,
      },
    ],
    props: [
      {
        name: "SchemaDisplay · method",
        type: '"GET" | "POST" | "PUT" | "PATCH" | "DELETE"',
        note: "Required.",
      },
      {
        name: "SchemaDisplay · path",
        type: "string",
        note: "Required. `{param}` segments are highlighted.",
      },
      { name: "SchemaDisplay · description", type: "string", note: "Endpoint summary." },
      {
        name: "SchemaDisplay · parameters",
        type: "SchemaParameter[]",
        note: "{ name, type, required?, description?, location? }",
      },
      {
        name: "SchemaDisplay · requestBody / responseBody",
        type: "SchemaProperty[]",
        note: "{ name, type, required?, description?, properties?, items? }, nested recursively.",
      },
      {
        name: "SchemaDisplayProperty",
        type: "SchemaProperty",
        note: "One property row, recursive.",
      },
      {
        name: "SchemaDisplayHeader / Method / Path / Description / Content / Parameters / Parameter / Request / Response / Example",
        type: "ComponentProps",
        note: "Parts for custom layouts.",
      },
    ],
  },
  {
    id: "snippet",
    group,
    title: "Snippet",
    intro:
      "A one-line command or code reference in a sunken field with a copy button. The field is read-only, so people can select part of it.",
    sections: [
      {
        id: "default",
        title: "With and without prefix",
        demo: <SnippetDemo />,
        code: `<Snippet code="bun add @vendlinc/vdc">
  <SnippetAddon><SnippetText>$</SnippetText></SnippetAddon>
  <SnippetInput />
  <SnippetCopyButton />
</Snippet>`,
      },
    ],
    props: [
      { name: "Snippet · code", type: "string", note: "Required. The text shown and copied." },
      {
        name: "SnippetInput",
        type: "Omit<ComponentProps<'input'>, 'value' | 'readOnly'>",
        note: "Value and readOnly are set for you.",
      },
      {
        name: "SnippetCopyButton · timeout / onCopy / onError",
        type: "number / () => void / (error: Error) => void",
        fallback: "2000",
        note: "Copy feedback.",
      },
      {
        name: "SnippetAddon / SnippetText",
        type: "ComponentProps",
        note: "Leading content such as a `$` prompt.",
      },
    ],
  },
  {
    id: "stack-trace",
    group,
    title: "Stack Trace",
    intro:
      "A parsed JavaScript or Node error trace: error type in red, message, and frames with clickable file paths. Frames in node_modules and node: are dimmed and can be hidden.",
    sections: [
      {
        id: "default",
        title: "Open",
        demo: <StackTraceDemo />,
        code: `<StackTrace trace={trace} defaultOpen onFilePathClick={(path, line, column) => open(path, line)}>
  <StackTraceHeader>
    <StackTraceError>
      <StackTraceErrorType />
      <StackTraceErrorMessage />
    </StackTraceError>
    <StackTraceActions>
      <StackTraceCopyButton />
      <StackTraceExpandButton />
    </StackTraceActions>
  </StackTraceHeader>
  <StackTraceContent>
    <StackTraceFrames />
  </StackTraceContent>
</StackTrace>`,
      },
      {
        id: "collapsed",
        title: "Collapsed",
        demo: <StackTraceDemo defaultOpen={false} />,
        code: `<StackTrace trace={trace}>…</StackTrace>`,
      },
      {
        id: "no-internal",
        title: "Hide internal frames",
        demo: <StackTraceDemo hideInternal />,
        code: `<StackTraceFrames showInternalFrames={false} />`,
      },
    ],
    props: [
      { name: "StackTrace · trace", type: "string", note: "Required. The raw V8 trace text." },
      {
        name: "StackTrace · open / defaultOpen / onOpenChange",
        type: "boolean / boolean / (open: boolean) => void",
        fallback: "false",
        note: "Open state of the frames.",
      },
      {
        name: "StackTrace · onFilePathClick",
        type: "(path: string, line?: number, column?: number) => void",
        note: "Makes file paths buttons.",
      },
      {
        name: "StackTraceContent · maxHeight",
        type: "number",
        fallback: "400",
        note: "Scrolls beyond this height (px at 1080p).",
      },
      {
        name: "StackTraceFrames · showInternalFrames",
        type: "boolean",
        fallback: "true",
        note: "Show node_modules and node: frames.",
      },
      {
        name: "StackTraceCopyButton · timeout / onCopy / onError",
        type: "number / () => void / (error: Error) => void",
        fallback: "2000",
        note: "Copies the raw trace.",
      },
      {
        name: "StackTraceErrorType / ErrorMessage",
        type: "ReactNode",
        note: "Children replace the parsed value.",
      },
    ],
  },
  {
    id: "terminal",
    group,
    title: "Terminal",
    intro:
      "Console output on a sunken well. ANSI colour codes are read and mapped to tokens: green, red and grey keep their meaning; yellow, blue, magenta and cyan fall back to ink steps. There is no streaming cursor animation; a static block marks live output.",
    sections: [
      {
        id: "default",
        title: "Output with controls",
        demo: <TerminalDemo />,
        code: `<Terminal output={output} isStreaming={streaming} onClear={() => setOutput("")} />

// Composed:
<Terminal output={output}>
  <TerminalHeader>
    <TerminalTitle>Build</TerminalTitle>
    <TerminalActions><TerminalCopyButton /></TerminalActions>
  </TerminalHeader>
  <TerminalContent />
</Terminal>`,
      },
    ],
    props: [
      {
        name: "Terminal · output",
        type: "string",
        note: "Required. Text with optional ANSI SGR codes.",
      },
      {
        name: "Terminal · isStreaming",
        type: "boolean",
        fallback: "false",
        note: "Shows a spinner and a static cursor block.",
      },
      {
        name: "Terminal · autoScroll",
        type: "boolean",
        fallback: "true",
        note: "Scrolls to the end when output changes.",
      },
      {
        name: "Terminal · onClear",
        type: "() => void",
        note: "Adds a clear button in the default layout.",
      },
      {
        name: "TerminalCopyButton · timeout / onCopy / onError",
        type: "number / () => void / (error: Error) => void",
        fallback: "2000",
        note: "Copies the output with escape codes removed.",
      },
      {
        name: "TerminalHeader / Title / Status / Actions / ClearButton / Content",
        type: "ComponentProps",
        note: "Parts for custom layouts.",
      },
      {
        name: "parseAnsi / stripAnsi",
        type: "(text: string) => AnsiSpan[] / string",
        note: "Helpers for other components.",
      },
    ],
  },
  {
    id: "test-results",
    group,
    title: "Test Results",
    intro:
      "A test run: summary, progress, collapsible suites and tests with status, duration and error details. Status is an icon with an accessible name plus colour. A running test shows a static ring.",
    sections: [
      {
        id: "default",
        title: "Suites with an error",
        demo: <TestResultsDemo />,
        code: `<TestResults summary={{ passed: 6, failed: 1, skipped: 1, total: 9, duration: 1420 }}>
  <TestResultsHeader>
    <TestResultsSummary />
    <TestResultsDuration />
  </TestResultsHeader>
  <TestResultsProgress />
  <TestResultsContent>
    <TestSuite name="sanitizer" status="failed" defaultOpen>
      <TestSuiteContent>
        <Test name="rejects script elements" status="failed" duration={12}>
          <TestError>
            <TestErrorMessage>Expected the preview to throw.</TestErrorMessage>
            <TestErrorStack>{stack}</TestErrorStack>
          </TestError>
        </Test>
      </TestSuiteContent>
    </TestSuite>
  </TestResultsContent>
</TestResults>`,
      },
      {
        id: "stats",
        title: "Suite stats",
        demo: <TestSuiteStatsExample />,
        code: `<TestSuiteStats passed={3} failed={1} skipped={1} />`,
      },
    ],
    props: [
      {
        name: "TestResults · summary",
        type: "{ passed; failed; skipped; total; duration? }",
        note: "Required. Duration is in ms.",
      },
      { name: "TestSuite · name", type: "string", note: "Required. Suite title." },
      {
        name: "TestSuite · status",
        type: '"passed" | "failed" | "skipped" | "running"',
        note: "Required.",
      },
      {
        name: "TestSuite · defaultOpen",
        type: "boolean",
        fallback: "false",
        note: "Initially expanded.",
      },
      { name: "Test · name / status", type: "string / TestStatusKind", note: "Required." },
      { name: "Test · duration", type: "number", note: "In ms." },
      {
        name: "TestSuiteStats · passed / failed / skipped",
        type: "number",
        fallback: "0",
        note: "Counts shown beside a suite.",
      },
      { name: "TestStatus · status", type: "TestStatusKind", note: "Standalone status mark." },
      {
        name: "TestResultsHeader / Summary / Duration / Progress / Content, TestName, TestDuration, TestError, TestErrorMessage, TestErrorStack",
        type: "ComponentProps",
        note: "Parts for custom layouts.",
      },
    ],
  },
  {
    id: "web-preview",
    group,
    title: "Web Preview",
    intro:
      "A browser-like frame: navigation bar, address field, an iframe and an optional console. The iframe runs in a sandbox without allow-same-origin. The demo uses `srcDoc`, so it needs no network.",
    sections: [
      {
        id: "default",
        title: "Preview with console",
        note: "Press Enter in the address field to change the URL. With `srcDoc` set, the body shows the document and ignores the address; without it, the address is the iframe `src`. The page inside the frame follows the system colour scheme, not the book theme.",
        demo: <WebPreviewDemo />,
        code: `<WebPreview defaultUrl="preview://welcome" onUrlChange={setUrl}>
  <WebPreviewNavigation>
    <WebPreviewNavigationButton tooltip="Back" icon={ArrowLeft} />
    <WebPreviewNavigationButton tooltip="Reload" icon={RefreshCw} />
    <WebPreviewUrl />
  </WebPreviewNavigation>
  <WebPreviewBody srcDoc={html} />
  <WebPreviewConsole logs={logs} />
</WebPreview>`,
      },
    ],
    props: [
      { name: "WebPreview · defaultUrl", type: "string", fallback: '""', note: "Initial address." },
      {
        name: "WebPreview · onUrlChange",
        type: "(url: string) => void",
        note: "Called when Enter commits a new address.",
      },
      {
        name: "WebPreviewNavigationButton · tooltip / label / icon",
        type: "string / string / ComponentType",
        note: "Icon button with a tooltip. `label` falls back to `tooltip`.",
      },
      { name: "WebPreviewUrl", type: "Input props", note: "Controlled by the context URL." },
      {
        name: "WebPreviewBody · src / srcDoc",
        type: "string",
        note: "Page source. `src` defaults to the context URL.",
      },
      {
        name: "WebPreviewBody · sandbox",
        type: "string",
        fallback: "allow-scripts allow-forms allow-popups",
        note: "Iframe sandbox flags.",
      },
      { name: "WebPreviewBody · loading", type: "ReactNode", note: "Shown over the page." },
      {
        name: "WebPreviewConsole · logs",
        type: "{ level: 'log' | 'warn' | 'error'; message: string; timestamp: Date }[]",
        note: "Entries shown in a collapsible panel.",
      },
    ],
  },
  {
    id: "ide-example",
    group,
    title: "IDE example",
    intro:
      "A small editor assembled from File Tree, Code Block, Tabs and Terminal. Click a file to open it in a tab.",
    sections: [
      {
        id: "default",
        title: "Editor with terminal",
        stage: "inset",
        demo: <IdeDemo />,
        code: `<div style={{ display: "grid", gridTemplateColumns: "15rem 1fr" }}>
  <FileTree selectedPath={selected} onSelect={open}>…</FileTree>
  <div>
    <Tabs value={selected} onValueChange={setSelected}>
      <TabsList variant="line">…</TabsList>
      <TabsContent value={selected}>
        <CodeBlock code={file.code} language={file.language} showLineNumbers />
      </TabsContent>
    </Tabs>
    <Terminal output={output} />
  </div>
</div>`,
      },
    ],
  },
];
