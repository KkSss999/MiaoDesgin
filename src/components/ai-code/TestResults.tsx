import { createContext, useContext, type ComponentProps } from "react";
import { Check, ChevronDown, Circle, CircleDashed, X } from "lucide-react";
import { cx } from "../../cx";
import { Progress } from "../feedback/Progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

export type TestStatusKind = "passed" | "failed" | "skipped" | "running";

export type TestResultsSummaryData = {
  passed: number;
  failed: number;
  skipped: number;
  total: number;
  /** Total run time in ms. */
  duration?: number;
};

const statusLabel: Record<TestStatusKind, string> = {
  passed: "Passed",
  failed: "Failed",
  skipped: "Skipped",
  running: "Running",
};

/** Formats ms as `120ms` or `1.42s`. */
export function formatTestDuration(ms: number) {
  return ms < 1000 ? `${Math.round(ms)}ms` : `${(ms / 1000).toFixed(2)}s`;
}

const ResultsContext = createContext<TestResultsSummaryData>({
  passed: 0,
  failed: 0,
  skipped: 0,
  total: 0,
});

export type TestResultsProps = Omit<ComponentProps<"div">, "children"> & {
  summary: TestResultsSummaryData;
  children?: ComponentProps<"div">["children"];
};

export function TestResults({ summary, className, children, ...rest }: TestResultsProps) {
  return (
    <ResultsContext.Provider value={summary}>
      <div {...rest} className={cx("vdc-test-results vdc-solid-2", className)}>
        {children ?? (
          <TestResultsHeader>
            <TestResultsSummary />
            <TestResultsDuration />
          </TestResultsHeader>
        )}
      </div>
    </ResultsContext.Provider>
  );
}

export function TestResultsHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-test-results-header", className)} />;
}

export function TestResultsSummary({ className, children, ...rest }: ComponentProps<"div">) {
  const { passed, failed, skipped, total } = useContext(ResultsContext);
  return (
    <div {...rest} className={cx("vdc-test-results-summary vdc-num", className)}>
      {children ?? (
        <>
          <span data-status="passed">{passed} passed</span>
          {failed > 0 ? <span data-status="failed">{failed} failed</span> : null}
          {skipped > 0 ? <span data-status="skipped">{skipped} skipped</span> : null}
          <span className="vdc-test-results-total">{total} total</span>
        </>
      )}
    </div>
  );
}

export function TestResultsDuration({ className, children, ...rest }: ComponentProps<"span">) {
  const { duration } = useContext(ResultsContext);
  if (duration === undefined && !children) return null;
  return (
    <span {...rest} className={cx("vdc-test-results-duration vdc-num", className)}>
      {children ?? formatTestDuration(duration ?? 0)}
    </span>
  );
}

export function TestResultsProgress({ className, ...rest }: ComponentProps<"div">) {
  const { passed, failed, skipped, total } = useContext(ResultsContext);
  const done = passed + failed + skipped;
  return (
    <div {...rest} className={cx("vdc-test-results-progress", className)}>
      <Progress
        value={total ? (done / total) * 100 : 0}
        aria-label={`${passed} of ${total} tests passed`}
      />
      <span className="vdc-num">
        {passed}/{total}
      </span>
    </div>
  );
}

export function TestResultsContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-test-results-content", className)} />;
}

function StatusIcon({ status }: { status: TestStatusKind }) {
  const props = { "aria-hidden": true, className: "vdc-test-status-icon" } as const;
  if (status === "passed") return <Check {...props} />;
  if (status === "failed") return <X {...props} />;
  if (status === "skipped") return <CircleDashed {...props} />;
  return <Circle {...props} />;
}

const SuiteContext = createContext<TestStatusKind>("passed");

export type TestSuiteProps = ComponentProps<typeof Collapsible> & {
  name: string;
  status: TestStatusKind;
};

export function TestSuite({
  name,
  status,
  className,
  children,
  defaultOpen,
  ...rest
}: TestSuiteProps) {
  return (
    <SuiteContext.Provider value={status}>
      <Collapsible
        defaultOpen={defaultOpen}
        {...rest}
        data-status={status}
        className={cx("vdc-test-suite", className)}
      >
        <CollapsibleTrigger className="vdc-test-suite-trigger">
          <ChevronDown className="vdc-test-suite-chevron" aria-hidden="true" />
          <TestStatusIndicator status={status} />
          <TestSuiteName>{name}</TestSuiteName>
        </CollapsibleTrigger>
        {children}
      </Collapsible>
    </SuiteContext.Provider>
  );
}

function TestStatusIndicator({ status }: { status: TestStatusKind }) {
  return (
    <span
      className="vdc-test-status"
      data-status={status}
      role="img"
      aria-label={statusLabel[status]}
    >
      <StatusIcon status={status} />
    </span>
  );
}

/** The status mark of the enclosing suite when used without `status`. */
export function TestStatus({
  status,
  ...rest
}: Omit<ComponentProps<"span">, "children"> & { status?: TestStatusKind }) {
  const inherited = useContext(SuiteContext);
  const value = status ?? inherited;
  return (
    <span
      {...rest}
      className={cx("vdc-test-status", rest.className)}
      data-status={value}
      role="img"
      aria-label={statusLabel[value]}
    >
      <StatusIcon status={value} />
    </span>
  );
}

export function TestSuiteName({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-test-suite-name", className)} />;
}

export type TestSuiteStatsProps = ComponentProps<"span"> & {
  passed?: number;
  failed?: number;
  skipped?: number;
};

export function TestSuiteStats({
  passed = 0,
  failed = 0,
  skipped = 0,
  className,
  ...rest
}: TestSuiteStatsProps) {
  return (
    <span {...rest} className={cx("vdc-test-suite-stats vdc-num", className)}>
      {passed > 0 ? <span data-status="passed">{passed} passed</span> : null}
      {failed > 0 ? <span data-status="failed">{failed} failed</span> : null}
      {skipped > 0 ? <span data-status="skipped">{skipped} skipped</span> : null}
    </span>
  );
}

export function TestSuiteContent({
  className,
  ...rest
}: ComponentProps<typeof CollapsibleContent>) {
  return <CollapsibleContent {...rest} className={cx("vdc-test-suite-content", className)} />;
}

export type TestProps = Omit<ComponentProps<"div">, "children"> & {
  name: string;
  status: TestStatusKind;
  /** Duration in ms. */
  duration?: number;
  children?: ComponentProps<"div">["children"];
};

export function Test({ name, status, duration, className, children, ...rest }: TestProps) {
  return (
    <div {...rest} data-status={status} className={cx("vdc-test", className)}>
      <div className="vdc-test-row">
        <TestStatusIndicator status={status} />
        <TestName>{name}</TestName>
        {duration !== undefined ? (
          <TestDuration>{formatTestDuration(duration)}</TestDuration>
        ) : null}
      </div>
      {children}
    </div>
  );
}

export function TestName({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-test-name", className)} />;
}

export function TestDuration({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-test-duration vdc-num", className)} />;
}

export function TestError({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-test-error", className)} />;
}

export function TestErrorMessage({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-test-error-message", className)} />;
}

export function TestErrorStack({ className, ...rest }: ComponentProps<"pre">) {
  return <pre {...rest} className={cx("vdc-test-error-stack", className)} />;
}
