import type { ReactNode } from "react";
import type { ZodType } from "zod";
import { get, set } from "react-hook-form";
import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import { Card, CardMeta, CardTitle } from "@vendlinc/vdc";

/** Options shared by the three profile demos. */
export const roles = [
  { value: "designer", label: "Designer" },
  { value: "engineer", label: "Engineer" },
  { value: "manager", label: "Product manager" },
] as const;

export const notificationOptions = [
  { id: "mentions", label: "Mentions and replies" },
  { id: "releases", label: "Release notes" },
  { id: "digest", label: "Weekly digest" },
] as const;

export const plans = [
  { id: "free", title: "Free", description: "Three projects, community support." },
  { id: "pro", title: "Pro", description: "Unlimited projects, email support." },
  { id: "team", title: "Team", description: "Shared workspace, SSO, audit log." },
] as const;

/** Wraps a demo form and its result readout. */
export function FormDemo({ children }: { children: ReactNode }) {
  return <div className="grid w-full max-w-[28rem] gap-4">{children}</div>;
}

/** Shows what a submit produced, in place of a network call. */
export function SubmitResult({ values }: { values: unknown }) {
  return (
    <Card level={1} aria-live="polite">
      <CardTitle>{values === undefined ? "Not submitted yet" : "Submitted values"}</CardTitle>
      {values === undefined ? (
        <CardMeta>Fill in the form and press Save.</CardMeta>
      ) : (
        <pre className="m-0 overflow-x-auto font-mono text-xs">
          {JSON.stringify(values, null, 2)}
        </pre>
      )}
    </Card>
  );
}

/**
 * A minimal zod 4 resolver for react-hook-form. It stands in for `zodResolver`
 * from `@hookform/resolvers/zod`, which this repo does not install.
 */
export function zodResolver<T extends FieldValues>(
  schema: ZodType<T>,
  /** Field arrays whose own errors belong under `.root`. */
  rootPaths: string[] = [],
): Resolver<T> {
  return (values) => {
    const result = schema.safeParse(values);
    if (result.success) return { values: result.data, errors: {} };
    const errors: Record<string, unknown> = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join(".");
      // An error on a field array itself goes to `root`, as react-hook-form expects.
      const target = rootPaths.includes(key) ? `${key}.root` : key;
      if (!get(errors, target)) set(errors, target, { type: issue.code, message: issue.message });
    }
    return { values: {}, errors: errors as FieldErrors<T> };
  };
}
