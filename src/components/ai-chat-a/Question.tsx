import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentProps,
  type FormEvent,
} from "react";
import { ToggleGroup } from "radix-ui";
import { cx } from "../../cx";
import { Button } from "../Button";

export type QuestionValue = {
  selectedValues: readonly string[];
  text: string;
};

export type QuestionResponse = {
  selectedValues: readonly string[];
  text?: string;
};

type QuestionContextValue = {
  value: QuestionValue;
  update: (next: Partial<QuestionValue>) => void;
  selectionMode: "single" | "multiple";
  disabled: boolean;
  submitting: boolean;
  promptId: string;
};

const QuestionContext = createContext<QuestionContextValue | null>(null);

function useQuestion() {
  const context = useContext(QuestionContext);
  if (!context) throw new Error("Question parts must sit inside Question");
  return context;
}

export type QuestionProps = Omit<ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
  value?: QuestionValue;
  defaultValue?: QuestionValue;
  /** `single` offers radio choices, `multiple` offers checkbox choices. */
  selectionMode?: "single" | "multiple";
  disabled?: boolean;
  onValueChange?: (value: QuestionValue) => void;
  /** Gets the chosen values and the trimmed text. May return a promise. */
  onSubmit?: (
    response: QuestionResponse,
    event: FormEvent<HTMLFormElement>,
  ) => void | Promise<void>;
};

const emptyValue: QuestionValue = { selectedValues: [], text: "" };

/** A question that pauses the work and asks the reader for choices, text, or both. */
export function Question({
  value: controlled,
  defaultValue = emptyValue,
  selectionMode = "single",
  disabled = false,
  onValueChange,
  onSubmit,
  className,
  children,
  ...rest
}: QuestionProps) {
  const [inner, setInner] = useState<QuestionValue>(defaultValue);
  const [submitting, setSubmitting] = useState(false);
  const promptId = useId();
  const value = controlled ?? inner;

  const update = (next: Partial<QuestionValue>) => {
    const merged = { ...value, ...next };
    if (controlled === undefined) setInner(merged);
    onValueChange?.(merged);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = value.text.trim();
    if (disabled || submitting || (value.selectedValues.length === 0 && text === "")) return;
    setSubmitting(true);
    try {
      await onSubmit?.({ selectedValues: value.selectedValues, ...(text ? { text } : {}) }, event);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <QuestionContext.Provider
      value={{ value, update, selectionMode, disabled, submitting, promptId }}
    >
      <form
        aria-labelledby={promptId}
        {...rest}
        onSubmit={handleSubmit}
        className={cx("vdc-question vdc-solid-2", className)}
      >
        {children}
      </form>
    </QuestionContext.Provider>
  );
}

export function QuestionPrompt({ className, ...rest }: ComponentProps<"p">) {
  const { promptId } = useQuestion();
  return <p id={promptId} {...rest} className={cx("vdc-question-prompt", className)} />;
}

export function QuestionDescription({ className, ...rest }: ComponentProps<"p">) {
  return <p {...rest} className={cx("vdc-question-description", className)} />;
}

/** The choices. Arrow keys move between them. */
export type QuestionOptionsProps = Omit<
  ComponentProps<typeof ToggleGroup.Root>,
  "type" | "value" | "defaultValue" | "onValueChange"
>;

export function QuestionOptions({ className, children, ...rest }: QuestionOptionsProps) {
  const { value, update, selectionMode, disabled } = useQuestion();
  const common = {
    disabled,
    className: cx("vdc-question-options", className),
    ...rest,
  };
  return selectionMode === "single" ? (
    <ToggleGroup.Root
      {...common}
      type="single"
      value={value.selectedValues[0] ?? ""}
      onValueChange={(next) => {
        if (next) update({ selectedValues: [next] });
      }}
    >
      {children}
    </ToggleGroup.Root>
  ) : (
    <ToggleGroup.Root
      {...common}
      type="multiple"
      value={[...value.selectedValues]}
      onValueChange={(next) => update({ selectedValues: next })}
    >
      {children}
    </ToggleGroup.Root>
  );
}

export type QuestionOptionProps = Omit<ComponentProps<typeof ToggleGroup.Item>, "value"> & {
  /** The stable value that lands in `selectedValues`. */
  value: string;
};

export function QuestionOption({ className, ...rest }: QuestionOptionProps) {
  return <ToggleGroup.Item {...rest} className={cx("vdc-question-option", className)} />;
}

export function QuestionInput({
  className,
  onChange,
  ...rest
}: Omit<ComponentProps<"textarea">, "value" | "defaultValue">) {
  const { value, update, disabled } = useQuestion();
  return (
    <textarea
      rows={2}
      {...rest}
      value={value.text}
      disabled={disabled || rest.disabled}
      className={cx("vdc-question-input", className)}
      onChange={(event) => {
        onChange?.(event);
        update({ text: event.currentTarget.value });
      }}
    />
  );
}

export function QuestionActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-question-actions", className)} />;
}

/** Stays disabled until there is a choice or non-blank text. */
export function QuestionSubmit({
  variant = "primary",
  size = "sm",
  children,
  ...rest
}: ComponentProps<typeof Button>) {
  const { value, disabled, submitting } = useQuestion();
  const empty = value.selectedValues.length === 0 && value.text.trim() === "";
  return (
    <Button
      type="submit"
      {...rest}
      variant={variant}
      size={size}
      disabled={rest.disabled || disabled || submitting || empty}
    >
      {children ?? "Answer"}
    </Button>
  );
}
