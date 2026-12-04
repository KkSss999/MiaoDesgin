import type { ComponentProps } from "react";
import { Bot } from "lucide-react";
import { cx } from "../../cx";
import { Badge } from "../feedback/Badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../nav/Accordion";

/** What AgentTool reads from a tool definition. */
export type AgentToolDefinition = {
  description?: string;
  /** A JSON schema, or any value that serialises to one. */
  inputSchema?: unknown;
};

export function Agent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-agent vdc-solid-2", className)} />;
}

export type AgentHeaderProps = ComponentProps<"div"> & { name: string; model?: string };

export function AgentHeader({ name, model, className, children, ...rest }: AgentHeaderProps) {
  return (
    <div {...rest} className={cx("vdc-agent-header", className)}>
      <Bot aria-hidden="true" />
      <span className="vdc-agent-name">{name}</span>
      {model ? <Badge variant="secondary">{model}</Badge> : null}
      {children}
    </div>
  );
}

export function AgentContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-agent-content", className)} />;
}

export type AgentInstructionsProps = Omit<ComponentProps<"div">, "children"> & { children: string };

export function AgentInstructions({ className, children, ...rest }: AgentInstructionsProps) {
  return (
    <div {...rest} className={cx("vdc-agent-section", className)}>
      <h4 className="vdc-agent-section-title">Instructions</h4>
      <p className="vdc-agent-instructions vdc-sunken">{children}</p>
    </div>
  );
}

export function AgentTools({
  type = "multiple",
  className,
  ...rest
}: ComponentProps<typeof Accordion>) {
  return (
    <div className={cx("vdc-agent-section", className)}>
      <h4 className="vdc-agent-section-title">Tools</h4>
      <Accordion {...({ type, ...rest } as ComponentProps<typeof Accordion>)} />
    </div>
  );
}

export type AgentToolProps = Omit<ComponentProps<typeof AccordionItem>, "value"> & {
  tool: AgentToolDefinition;
  /** The tool's name. Doubles as the accordion item value. */
  value: string;
};

export function AgentTool({ tool, value, className, ...rest }: AgentToolProps) {
  return (
    <AccordionItem value={value} {...rest} className={className}>
      <AccordionTrigger>{value}</AccordionTrigger>
      <AccordionContent>
        {tool.description ? <p className="vdc-agent-tool-description">{tool.description}</p> : null}
        {tool.inputSchema !== undefined ? (
          <pre className="vdc-agent-code vdc-sunken">
            {JSON.stringify(tool.inputSchema, null, 2)}
          </pre>
        ) : null}
      </AccordionContent>
    </AccordionItem>
  );
}

export type AgentOutputProps = ComponentProps<"div"> & {
  /** The output schema, as source text. */
  schema: string;
};

export function AgentOutput({ schema, className, ...rest }: AgentOutputProps) {
  return (
    <div {...rest} className={cx("vdc-agent-section", className)}>
      <h4 className="vdc-agent-section-title">Output schema</h4>
      <pre className="vdc-agent-code vdc-sunken">{schema}</pre>
    </div>
  );
}
