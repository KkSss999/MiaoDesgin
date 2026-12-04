import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../cx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../nav/Collapsible";

export type SchemaHttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type SchemaParameter = {
  name: string;
  type: string;
  required?: boolean;
  description?: string;
  location?: "path" | "query" | "header";
};

export type SchemaProperty = {
  name: string;
  type: string;
  required?: boolean;
  description?: string;
  /** Child properties of an object. */
  properties?: SchemaProperty[];
  /** Item schema of an array. */
  items?: SchemaProperty;
};

type SchemaContextValue = {
  method: SchemaHttpMethod;
  path: string;
  description?: string;
  parameters?: SchemaParameter[];
  requestBody?: SchemaProperty[];
  responseBody?: SchemaProperty[];
};

const SchemaContext = createContext<SchemaContextValue>({ method: "GET", path: "" });

export type SchemaDisplayProps = Omit<ComponentProps<"div">, "children"> &
  SchemaContextValue & { children?: ReactNode };

/** An endpoint reference. Without children it renders every part it has data for. */
export function SchemaDisplay({
  method,
  path,
  description,
  parameters,
  requestBody,
  responseBody,
  className,
  children,
  ...rest
}: SchemaDisplayProps) {
  return (
    <SchemaContext.Provider
      value={{ method, path, description, parameters, requestBody, responseBody }}
    >
      <div {...rest} className={cx("vdc-schema vdc-solid-2", className)}>
        {children ?? (
          <>
            <SchemaDisplayHeader>
              <div className="vdc-schema-line">
                <SchemaDisplayMethod />
                <SchemaDisplayPath />
              </div>
              {description ? <SchemaDisplayDescription /> : null}
            </SchemaDisplayHeader>
            <SchemaDisplayContent>
              {parameters?.length ? <SchemaDisplayParameters /> : null}
              {requestBody?.length ? <SchemaDisplayRequest /> : null}
              {responseBody?.length ? <SchemaDisplayResponse /> : null}
            </SchemaDisplayContent>
          </>
        )}
      </div>
    </SchemaContext.Provider>
  );
}

export function SchemaDisplayHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-schema-header", className)} />;
}

export function SchemaDisplayMethod({ className, children, ...rest }: ComponentProps<"span">) {
  const { method } = useContext(SchemaContext);
  return (
    <span {...rest} data-method={method} className={cx("vdc-schema-method vdc-num", className)}>
      {children ?? method}
    </span>
  );
}

/** The path, with `{param}` segments set apart. */
export function SchemaDisplayPath({ className, children, ...rest }: ComponentProps<"span">) {
  const { path } = useContext(SchemaContext);
  const parts = path.split(/(\{[^}]+\})/g);
  return (
    <span {...rest} className={cx("vdc-schema-path", className)}>
      {children ??
        parts.map((part, index) =>
          part.startsWith("{") ? (
            <span key={index} className="vdc-schema-path-param">
              {part}
            </span>
          ) : (
            part
          ),
        )}
    </span>
  );
}

export function SchemaDisplayDescription({ className, children, ...rest }: ComponentProps<"p">) {
  const { description } = useContext(SchemaContext);
  return (
    <p {...rest} className={cx("vdc-schema-description", className)}>
      {children ?? description}
    </p>
  );
}

export function SchemaDisplayContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-schema-content", className)} />;
}

function Section({
  title,
  count,
  children,
  defaultOpen = true,
}: {
  title: string;
  count?: number;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <Collapsible defaultOpen={defaultOpen} className="vdc-schema-section">
      <CollapsibleTrigger className="vdc-schema-section-trigger">
        <ChevronDown className="vdc-schema-chevron" aria-hidden="true" />
        <span>{title}</span>
        {count !== undefined ? <span className="vdc-schema-count vdc-num">{count}</span> : null}
      </CollapsibleTrigger>
      <CollapsibleContent className="vdc-schema-section-content">{children}</CollapsibleContent>
    </Collapsible>
  );
}

export function SchemaDisplayParameters({
  children,
  ...rest
}: { children?: ReactNode } & Omit<ComponentProps<"div">, "children">) {
  const { parameters = [] } = useContext(SchemaContext);
  return (
    <Section title="Parameters" count={parameters.length}>
      <div {...rest}>
        {children ??
          parameters.map((parameter) => (
            <SchemaDisplayParameter
              key={`${parameter.location}-${parameter.name}`}
              {...parameter}
            />
          ))}
      </div>
    </Section>
  );
}

export function SchemaDisplayParameter({
  name,
  type,
  required,
  description,
  location,
  className,
  ...rest
}: ComponentProps<"div"> & SchemaParameter) {
  return (
    <div {...rest} className={cx("vdc-schema-property", className)}>
      <div className="vdc-schema-property-line">
        <span className="vdc-schema-property-name">{name}</span>
        <span className="vdc-schema-property-type vdc-num">{type}</span>
        {location ? <span className="vdc-schema-tag">{location}</span> : null}
        {required ? (
          <span className="vdc-schema-tag" data-required="">
            required
          </span>
        ) : null}
      </div>
      {description ? <p className="vdc-schema-property-description">{description}</p> : null}
    </div>
  );
}

export function SchemaDisplayRequest({ children }: { children?: ReactNode }) {
  const { requestBody = [] } = useContext(SchemaContext);
  return (
    <Section title="Request body">
      {children ?? requestBody.map((p) => <SchemaDisplayProperty key={p.name} {...p} />)}
    </Section>
  );
}

export function SchemaDisplayResponse({ children }: { children?: ReactNode }) {
  const { responseBody = [] } = useContext(SchemaContext);
  return (
    <Section title="Response body">
      {children ?? responseBody.map((p) => <SchemaDisplayProperty key={p.name} {...p} />)}
    </Section>
  );
}

export type SchemaDisplayPropertyProps = Omit<ComponentProps<"div">, "children"> &
  SchemaProperty & { depth?: number };

/** One property. Objects list their `properties` and arrays their `items`, recursively. */
export function SchemaDisplayProperty({
  name,
  type,
  required,
  description,
  properties,
  items,
  depth = 0,
  className,
  ...rest
}: SchemaDisplayPropertyProps) {
  const nested = properties ?? (items?.properties ? items.properties : undefined);
  return (
    <div {...rest} className={cx("vdc-schema-property", className)} data-depth={depth}>
      <div className="vdc-schema-property-line">
        <span className="vdc-schema-property-name">{name}</span>
        <span className="vdc-schema-property-type vdc-num">
          {type}
          {items ? `<${items.type}>` : ""}
        </span>
        {required ? (
          <span className="vdc-schema-tag" data-required="">
            required
          </span>
        ) : null}
      </div>
      {description ? <p className="vdc-schema-property-description">{description}</p> : null}
      {nested?.length ? (
        <div className="vdc-schema-nested">
          {nested.map((child) => (
            <SchemaDisplayProperty key={child.name} {...child} depth={depth + 1} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SchemaDisplayExample({ className, ...rest }: ComponentProps<"pre">) {
  return <pre {...rest} className={cx("vdc-schema-example vdc-sunken", className)} />;
}
