import { useRef, useState } from "react";
import { Controller, useFieldArray, useForm as useRhf } from "react-hook-form";
import { useForm as useTanstackForm } from "@tanstack/react-form";
import { Field as FormischField, Form, reset, useForm as useFormisch } from "@formisch/react";
import { Plus, X } from "lucide-react";
import { z } from "zod";
import * as v from "valibot";
import {
  Button,
  Checkbox,
  DatePicker,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  IconButton,
  Input,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";
import {
  FormDemo,
  notificationOptions,
  plans,
  roles,
  SubmitResult,
  zodResolver,
} from "./forms-helpers";

/* ── react-hook-form + zod ──────────────────────────────────────────────── */

const rhfSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters.")
    .max(160, "Bio must be at most 160 characters."),
  role: z.string().min(1, "Pick a role."),
  notifications: z.array(z.string()).min(1, "Select at least one notification."),
  plan: z.enum(["free", "pro", "team"], { error: "Choose a plan." }),
  publicProfile: z.boolean(),
  birthday: z
    .date({ error: "Pick your birthday." })
    .max(new Date(), "Birthday must be in the past."),
});

type RhfValues = z.infer<typeof rhfSchema>;

function RhfProfileForm() {
  const [result, setResult] = useState<RhfValues>();
  const form = useRhf<RhfValues>({
    resolver: zodResolver(rhfSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      bio: "",
      role: "",
      notifications: ["mentions"],
      plan: undefined,
      publicProfile: false,
      birthday: undefined,
    },
  });

  return (
    <FormDemo>
      <form onSubmit={form.handleSubmit(setResult)} noValidate>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="rhf-name">Name</FieldLabel>
                <Input
                  {...field}
                  id="rhf-name"
                  aria-invalid={fieldState.invalid}
                  placeholder="Ada Lovelace"
                  autoComplete="off"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="bio"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="rhf-bio">Bio</FieldLabel>
                <Textarea
                  {...field}
                  id="rhf-bio"
                  aria-invalid={fieldState.invalid}
                  placeholder="Tell people a little about yourself."
                  rows={3}
                />
                <FieldDescription>{field.value.length}/160 characters.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="role"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="rhf-role">Role</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="rhf-role"
                    aria-invalid={fieldState.invalid}
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="birthday"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field invalid={fieldState.invalid}>
                <FieldLabel htmlFor="rhf-birthday">Birthday</FieldLabel>
                <DatePicker
                  id="rhf-birthday"
                  value={field.value}
                  onValueChange={field.onChange}
                  captionLayout="dropdown"
                  startMonth={new Date(1940, 0)}
                  endMonth={new Date()}
                  disabledDays={{ after: new Date() }}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="notifications"
            control={form.control}
            render={({ field, fieldState }) => (
              <FieldSet>
                <FieldLegend variant="label">Notifications</FieldLegend>
                <FieldDescription>Choose what we email you about.</FieldDescription>
                <FieldGroup>
                  {notificationOptions.map((option) => (
                    <Field key={option.id} orientation="horizontal" invalid={fieldState.invalid}>
                      <Checkbox
                        id={"rhf-" + option.id}
                        aria-invalid={fieldState.invalid}
                        checked={field.value.includes(option.id)}
                        onCheckedChange={(checked) =>
                          field.onChange(
                            checked === true
                              ? [...field.value, option.id]
                              : field.value.filter((id) => id !== option.id),
                          )
                        }
                      />
                      <FieldLabel htmlFor={"rhf-" + option.id}>{option.label}</FieldLabel>
                    </Field>
                  ))}
                </FieldGroup>
                <FieldError errors={[fieldState.error]} />
              </FieldSet>
            )}
          />
          <Controller
            name="plan"
            control={form.control}
            render={({ field, fieldState }) => (
              <FieldSet>
                <FieldLegend variant="label">Plan</FieldLegend>
                <RadioGroup
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={field.onChange}
                  aria-invalid={fieldState.invalid}
                >
                  {plans.map((plan) => (
                    <Field key={plan.id} orientation="horizontal" invalid={fieldState.invalid}>
                      <RadioGroupItem
                        value={plan.id}
                        id={"rhf-plan-" + plan.id}
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldContent>
                        <FieldLabel htmlFor={"rhf-plan-" + plan.id}>{plan.title}</FieldLabel>
                        <FieldDescription>{plan.description}</FieldDescription>
                      </FieldContent>
                    </Field>
                  ))}
                </RadioGroup>
                <FieldError errors={[fieldState.error]} />
              </FieldSet>
            )}
          />
          <Controller
            name="publicProfile"
            control={form.control}
            render={({ field }) => (
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="rhf-public">Public profile</FieldLabel>
                  <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
                </FieldContent>
                <Switch id="rhf-public" checked={field.value} onChange={field.onChange} />
              </Field>
            )}
          />
          <Field orientation="horizontal">
            <Button
              onClick={() => {
                form.reset();
                setResult(undefined);
              }}
            >
              Reset
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <SubmitResult values={result} />
    </FormDemo>
  );
}

const rhfCode = `import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Button, Checkbox, DatePicker, Field, FieldContent, FieldDescription, FieldError,
  FieldGroup, FieldLabel, FieldLegend, FieldSet, Input, RadioGroup, RadioGroupItem,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Textarea,
} from "@vendlinc/vdc";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  bio: z.string().min(10, "Bio must be at least 10 characters.").max(160, "Bio must be at most 160 characters."),
  role: z.string().min(1, "Pick a role."),
  notifications: z.array(z.string()).min(1, "Select at least one notification."),
  plan: z.enum(["free", "pro", "team"], { error: "Choose a plan." }),
  publicProfile: z.boolean(),
  birthday: z.date({ error: "Pick your birthday." }).max(new Date(), "Birthday must be in the past."),
});
type Values = z.infer<typeof schema>;

const roles = [
  { value: "designer", label: "Designer" },
  { value: "engineer", label: "Engineer" },
  { value: "manager", label: "Product manager" },
];
const notificationOptions = [
  { id: "mentions", label: "Mentions and replies" },
  { id: "releases", label: "Release notes" },
  { id: "digest", label: "Weekly digest" },
];
const plans = [
  { id: "free", title: "Free", description: "Three projects, community support." },
  { id: "pro", title: "Pro", description: "Unlimited projects, email support." },
  { id: "team", title: "Team", description: "Shared workspace, SSO, audit log." },
];

export function ProfileForm() {
  const [result, setResult] = useState<Values>();
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "", bio: "", role: "", notifications: ["mentions"],
      plan: undefined, publicProfile: false, birthday: undefined,
    },
  });

  return (
    <form onSubmit={form.handleSubmit(setResult)} noValidate>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-name">Name</FieldLabel>
              <Input {...field} id="rhf-name" aria-invalid={fieldState.invalid} autoComplete="off" />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="bio"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-bio">Bio</FieldLabel>
              <Textarea {...field} id="rhf-bio" aria-invalid={fieldState.invalid} rows={3} />
              <FieldDescription>{field.value.length}/160 characters.</FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-role">Role</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="rhf-role" aria-invalid={fieldState.invalid} onBlur={field.onBlur}>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="birthday"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field invalid={fieldState.invalid}>
              <FieldLabel htmlFor="rhf-birthday">Birthday</FieldLabel>
              <DatePicker
                id="rhf-birthday"
                value={field.value}
                onValueChange={field.onChange}
                captionLayout="dropdown"
                startMonth={new Date(1940, 0)}
                endMonth={new Date()}
                disabledDays={{ after: new Date() }}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="notifications"
          control={form.control}
          render={({ field, fieldState }) => (
            <FieldSet>
              <FieldLegend variant="label">Notifications</FieldLegend>
              <FieldDescription>Choose what we email you about.</FieldDescription>
              <FieldGroup>
                {notificationOptions.map((option) => (
                  <Field key={option.id} orientation="horizontal" invalid={fieldState.invalid}>
                    <Checkbox
                      id={"rhf-" + option.id}
                      aria-invalid={fieldState.invalid}
                      checked={field.value.includes(option.id)}
                      onCheckedChange={(checked) =>
                        field.onChange(
                          checked === true
                            ? [...field.value, option.id]
                            : field.value.filter((id) => id !== option.id),
                        )
                      }
                    />
                    <FieldLabel htmlFor={"rhf-" + option.id}>{option.label}</FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
              <FieldError errors={[fieldState.error]} />
            </FieldSet>
          )}
        />
        <Controller
          name="plan"
          control={form.control}
          render={({ field, fieldState }) => (
            <FieldSet>
              <FieldLegend variant="label">Plan</FieldLegend>
              <RadioGroup
                name={field.name}
                value={field.value ?? ""}
                onValueChange={field.onChange}
                aria-invalid={fieldState.invalid}
              >
                {plans.map((plan) => (
                  <Field key={plan.id} orientation="horizontal" invalid={fieldState.invalid}>
                    <RadioGroupItem
                      value={plan.id}
                      id={"rhf-plan-" + plan.id}
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldContent>
                      <FieldLabel htmlFor={"rhf-plan-" + plan.id}>{plan.title}</FieldLabel>
                      <FieldDescription>{plan.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </RadioGroup>
              <FieldError errors={[fieldState.error]} />
            </FieldSet>
          )}
        />
        <Controller
          name="publicProfile"
          control={form.control}
          render={({ field }) => (
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="rhf-public">Public profile</FieldLabel>
                <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
              </FieldContent>
              <Switch id="rhf-public" checked={field.value} onChange={field.onChange} />
            </Field>
          )}
        />
        <Field orientation="horizontal">
          <Button onClick={() => { form.reset(); setResult(undefined); }}>Reset</Button>
          <Button type="submit" variant="primary">Save</Button>
        </Field>
      </FieldGroup>
      <pre>{result ? JSON.stringify(result, null, 2) : "Not submitted yet"}</pre>
    </form>
  );
}`;

/* ── @tanstack/react-form + zod ─────────────────────────────────────────── */

const tanstackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters.")
    .max(160, "Bio must be at most 160 characters."),
  role: z.string().min(1, "Pick a role."),
  notifications: z.array(z.string()).min(1, "Select at least one notification."),
  plan: z.enum(["free", "pro", "team"], { error: "Choose a plan." }),
  publicProfile: z.boolean(),
  birthday: z
    .date({ error: "Pick your birthday." })
    .max(new Date(), "Birthday must be in the past."),
});

/** What the inputs hold before they are valid: no plan and no birthday yet. */
type TanstackValues = Omit<z.infer<typeof tanstackSchema>, "plan" | "birthday"> & {
  plan: z.infer<typeof tanstackSchema>["plan"] | "";
  birthday: Date | undefined;
};

const tanstackDefaults: TanstackValues = {
  name: "",
  bio: "",
  role: "",
  notifications: ["mentions"],
  plan: "",
  publicProfile: false,
  birthday: undefined,
};

function TanstackProfileForm() {
  const [result, setResult] = useState<TanstackValues>();
  const form = useTanstackForm({
    defaultValues: tanstackDefaults,
    validators: { onChange: tanstackSchema },
    onSubmit: ({ value }) => setResult(value),
  });

  return (
    <FormDemo>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field name="name">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={invalid}
                    placeholder="Ada Lovelace"
                    autoComplete="off"
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="bio">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Bio</FieldLabel>
                  <Textarea
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={invalid}
                    placeholder="Tell people a little about yourself."
                    rows={3}
                  />
                  <FieldDescription>{field.state.value.length}/160 characters.</FieldDescription>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="role">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Role</FieldLabel>
                  <Select value={field.state.value} onValueChange={field.handleChange}>
                    <SelectTrigger id={field.name} aria-invalid={invalid} onBlur={field.handleBlur}>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="birthday">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field invalid={invalid}>
                  <FieldLabel htmlFor={field.name}>Birthday</FieldLabel>
                  <DatePicker
                    id={field.name}
                    value={field.state.value}
                    onValueChange={(date) => {
                      field.handleChange(date);
                      field.handleBlur();
                    }}
                    captionLayout="dropdown"
                    startMonth={new Date(1940, 0)}
                    endMonth={new Date()}
                    disabledDays={{ after: new Date() }}
                  />
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="notifications">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <FieldSet>
                  <FieldLegend variant="label">Notifications</FieldLegend>
                  <FieldDescription>Choose what we email you about.</FieldDescription>
                  <FieldGroup>
                    {notificationOptions.map((option) => (
                      <Field key={option.id} orientation="horizontal" invalid={invalid}>
                        <Checkbox
                          id={"tsf-" + option.id}
                          aria-invalid={invalid}
                          checked={field.state.value.includes(option.id)}
                          onCheckedChange={(checked) => {
                            field.handleChange(
                              checked === true
                                ? [...field.state.value, option.id]
                                : field.state.value.filter((id) => id !== option.id),
                            );
                            field.handleBlur();
                          }}
                        />
                        <FieldLabel htmlFor={"tsf-" + option.id}>{option.label}</FieldLabel>
                      </Field>
                    ))}
                  </FieldGroup>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </FieldSet>
              );
            }}
          </form.Field>
          <form.Field name="plan">
            {(field) => {
              const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <FieldSet>
                  <FieldLegend variant="label">Plan</FieldLegend>
                  <RadioGroup
                    name={field.name}
                    value={field.state.value}
                    onValueChange={(value) => {
                      field.handleChange(value as TanstackValues["plan"]);
                      field.handleBlur();
                    }}
                    aria-invalid={invalid}
                  >
                    {plans.map((plan) => (
                      <Field key={plan.id} orientation="horizontal" invalid={invalid}>
                        <RadioGroupItem
                          value={plan.id}
                          id={"tsf-plan-" + plan.id}
                          aria-invalid={invalid}
                        />
                        <FieldContent>
                          <FieldLabel htmlFor={"tsf-plan-" + plan.id}>{plan.title}</FieldLabel>
                          <FieldDescription>{plan.description}</FieldDescription>
                        </FieldContent>
                      </Field>
                    ))}
                  </RadioGroup>
                  {invalid && <FieldError errors={field.state.meta.errors} />}
                </FieldSet>
              );
            }}
          </form.Field>
          <form.Field name="publicProfile">
            {(field) => (
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor={field.name}>Public profile</FieldLabel>
                  <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
                </FieldContent>
                <Switch id={field.name} checked={field.state.value} onChange={field.handleChange} />
              </Field>
            )}
          </form.Field>
          <Field orientation="horizontal">
            <Button
              onClick={() => {
                form.reset();
                setResult(undefined);
              }}
            >
              Reset
            </Button>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  Save
                </Button>
              )}
            </form.Subscribe>
          </Field>
        </FieldGroup>
      </form>
      <SubmitResult values={result} />
    </FormDemo>
  );
}

const tanstackCode = `import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  Button, Checkbox, DatePicker, Field, FieldContent, FieldDescription, FieldError,
  FieldGroup, FieldLabel, FieldLegend, FieldSet, Input, RadioGroup, RadioGroupItem,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Textarea,
} from "@vendlinc/vdc";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  bio: z.string().min(10, "Bio must be at least 10 characters.").max(160, "Bio must be at most 160 characters."),
  role: z.string().min(1, "Pick a role."),
  notifications: z.array(z.string()).min(1, "Select at least one notification."),
  plan: z.enum(["free", "pro", "team"], { error: "Choose a plan." }),
  publicProfile: z.boolean(),
  birthday: z.date({ error: "Pick your birthday." }).max(new Date(), "Birthday must be in the past."),
});

// What the inputs hold before they are valid: no plan and no birthday yet.
type Values = Omit<z.infer<typeof schema>, "plan" | "birthday"> & {
  plan: z.infer<typeof schema>["plan"] | "";
  birthday: Date | undefined;
};

const defaultValues: Values = {
  name: "", bio: "", role: "", notifications: ["mentions"],
  plan: "", publicProfile: false, birthday: undefined,
};

// roles, notificationOptions and plans are plain arrays, as in the react-hook-form page.

export function ProfileForm() {
  const [result, setResult] = useState<Values>();
  const form = useForm({
    defaultValues,
    validators: { onChange: schema },
    onSubmit: ({ value }) => setResult(value),
  });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.Field name="name">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={invalid}
                  autoComplete="off"
                />
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="bio">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Bio</FieldLabel>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={invalid}
                  rows={3}
                />
                <FieldDescription>{field.state.value.length}/160 characters.</FieldDescription>
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="role">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Role</FieldLabel>
                <Select value={field.state.value} onValueChange={field.handleChange}>
                  <SelectTrigger id={field.name} aria-invalid={invalid} onBlur={field.handleBlur}>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="birthday">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Birthday</FieldLabel>
                <DatePicker
                  id={field.name}
                  value={field.state.value}
                  onValueChange={(date) => {
                    field.handleChange(date);
                    field.handleBlur();
                  }}
                  captionLayout="dropdown"
                  startMonth={new Date(1940, 0)}
                  endMonth={new Date()}
                  disabledDays={{ after: new Date() }}
                />
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="notifications">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <FieldSet>
                <FieldLegend variant="label">Notifications</FieldLegend>
                <FieldDescription>Choose what we email you about.</FieldDescription>
                <FieldGroup>
                  {notificationOptions.map((option) => (
                    <Field key={option.id} orientation="horizontal" invalid={invalid}>
                      <Checkbox
                        id={"tsf-" + option.id}
                        aria-invalid={invalid}
                        checked={field.state.value.includes(option.id)}
                        onCheckedChange={(checked) => {
                          field.handleChange(
                            checked === true
                              ? [...field.state.value, option.id]
                              : field.state.value.filter((id) => id !== option.id),
                          );
                          field.handleBlur();
                        }}
                      />
                      <FieldLabel htmlFor={"tsf-" + option.id}>{option.label}</FieldLabel>
                    </Field>
                  ))}
                </FieldGroup>
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </FieldSet>
            );
          }}
        </form.Field>
        <form.Field name="plan">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <FieldSet>
                <FieldLegend variant="label">Plan</FieldLegend>
                <RadioGroup
                  name={field.name}
                  value={field.state.value}
                  onValueChange={(value) => {
                    field.handleChange(value as Values["plan"]);
                    field.handleBlur();
                  }}
                  aria-invalid={invalid}
                >
                  {plans.map((plan) => (
                    <Field key={plan.id} orientation="horizontal" invalid={invalid}>
                      <RadioGroupItem
                        value={plan.id}
                        id={"tsf-plan-" + plan.id}
                        aria-invalid={invalid}
                      />
                      <FieldContent>
                        <FieldLabel htmlFor={"tsf-plan-" + plan.id}>{plan.title}</FieldLabel>
                        <FieldDescription>{plan.description}</FieldDescription>
                      </FieldContent>
                    </Field>
                  ))}
                </RadioGroup>
                {invalid && <FieldError errors={field.state.meta.errors} />}
              </FieldSet>
            );
          }}
        </form.Field>
        <form.Field name="publicProfile">
          {(field) => (
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={field.name}>Public profile</FieldLabel>
                <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
              </FieldContent>
              <Switch id={field.name} checked={field.state.value} onChange={field.handleChange} />
            </Field>
          )}
        </form.Field>
        <Field orientation="horizontal">
          <Button onClick={() => { form.reset(); setResult(undefined); }}>Reset</Button>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isSubmitting) => (
              <Button type="submit" variant="primary" disabled={isSubmitting}>Save</Button>
            )}
          </form.Subscribe>
        </Field>
      </FieldGroup>
      <pre>{result ? JSON.stringify(result, null, 2) : "Not submitted yet"}</pre>
    </form>
  );
}`;

/* ── @formisch/react + valibot ──────────────────────────────────────────── */

const formischSchema = v.object({
  name: v.pipe(v.string(), v.minLength(2, "Name must be at least 2 characters.")),
  bio: v.pipe(
    v.string(),
    v.minLength(10, "Bio must be at least 10 characters."),
    v.maxLength(160, "Bio must be at most 160 characters."),
  ),
  role: v.pipe(v.string(), v.nonEmpty("Pick a role.")),
  notifications: v.pipe(v.array(v.string()), v.minLength(1, "Select at least one notification.")),
  plan: v.picklist(["free", "pro", "team"], "Choose a plan."),
  publicProfile: v.boolean(),
  birthday: v.pipe(
    v.date("Pick your birthday."),
    v.maxValue(new Date(), "Birthday must be in the past."),
  ),
});

function FormischProfileForm() {
  const [result, setResult] = useState<v.InferOutput<typeof formischSchema>>();
  const form = useFormisch({
    schema: formischSchema,
    validate: "blur",
    revalidate: "input",
    initialInput: {
      name: "",
      bio: "",
      role: "",
      notifications: ["mentions"],
      publicProfile: false,
    },
  });

  return (
    <FormDemo>
      <Form of={form} onSubmit={(output) => setResult(output)}>
        <FieldGroup>
          <FormischField of={form} path={["name"]}>
            {(field) => (
              <Field invalid={field.errors !== null}>
                <FieldLabel htmlFor="fmi-name">Name</FieldLabel>
                <Input
                  {...field.props}
                  id="fmi-name"
                  value={field.input ?? ""}
                  aria-invalid={field.errors !== null}
                  placeholder="Ada Lovelace"
                  autoComplete="off"
                />
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </Field>
            )}
          </FormischField>
          <FormischField of={form} path={["bio"]}>
            {(field) => (
              <Field invalid={field.errors !== null}>
                <FieldLabel htmlFor="fmi-bio">Bio</FieldLabel>
                <Textarea
                  {...field.props}
                  id="fmi-bio"
                  value={field.input ?? ""}
                  aria-invalid={field.errors !== null}
                  placeholder="Tell people a little about yourself."
                  rows={3}
                />
                <FieldDescription>{(field.input ?? "").length}/160 characters.</FieldDescription>
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </Field>
            )}
          </FormischField>
          <FormischField of={form} path={["role"]}>
            {(field) => (
              <Field invalid={field.errors !== null}>
                <FieldLabel htmlFor="fmi-role">Role</FieldLabel>
                <Select value={field.input ?? ""} onValueChange={field.onChange}>
                  <SelectTrigger id="fmi-role" aria-invalid={field.errors !== null}>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.value} value={role.value}>
                        {role.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </Field>
            )}
          </FormischField>
          <FormischField of={form} path={["birthday"]}>
            {(field) => (
              <Field invalid={field.errors !== null}>
                <FieldLabel htmlFor="fmi-birthday">Birthday</FieldLabel>
                <DatePicker
                  id="fmi-birthday"
                  value={field.input}
                  onValueChange={field.onChange}
                  captionLayout="dropdown"
                  startMonth={new Date(1940, 0)}
                  endMonth={new Date()}
                  disabledDays={{ after: new Date() }}
                />
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </Field>
            )}
          </FormischField>
          <FormischField of={form} path={["notifications"]}>
            {(field) => (
              <FieldSet>
                <FieldLegend variant="label">Notifications</FieldLegend>
                <FieldDescription>Choose what we email you about.</FieldDescription>
                <FieldGroup>
                  {notificationOptions.map((option) => (
                    <Field key={option.id} orientation="horizontal" invalid={field.errors !== null}>
                      <Checkbox
                        id={"fmi-" + option.id}
                        aria-invalid={field.errors !== null}
                        checked={field.input?.includes(option.id) ?? false}
                        onCheckedChange={(checked) => {
                          const current = field.input ?? [];
                          field.onChange(
                            checked === true
                              ? [...current, option.id]
                              : current.filter((id) => id !== option.id),
                          );
                        }}
                      />
                      <FieldLabel htmlFor={"fmi-" + option.id}>{option.label}</FieldLabel>
                    </Field>
                  ))}
                </FieldGroup>
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </FieldSet>
            )}
          </FormischField>
          <FormischField of={form} path={["plan"]}>
            {(field) => (
              <FieldSet>
                <FieldLegend variant="label">Plan</FieldLegend>
                <RadioGroup
                  value={field.input ?? ""}
                  onValueChange={(value) => field.onChange(value as (typeof plans)[number]["id"])}
                  aria-invalid={field.errors !== null}
                >
                  {plans.map((plan) => (
                    <Field key={plan.id} orientation="horizontal" invalid={field.errors !== null}>
                      <RadioGroupItem
                        value={plan.id}
                        id={"fmi-plan-" + plan.id}
                        aria-invalid={field.errors !== null}
                      />
                      <FieldContent>
                        <FieldLabel htmlFor={"fmi-plan-" + plan.id}>{plan.title}</FieldLabel>
                        <FieldDescription>{plan.description}</FieldDescription>
                      </FieldContent>
                    </Field>
                  ))}
                </RadioGroup>
                {field.errors && (
                  <FieldError errors={field.errors.map((message) => ({ message }))} />
                )}
              </FieldSet>
            )}
          </FormischField>
          <FormischField of={form} path={["publicProfile"]}>
            {(field) => (
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="fmi-public">Public profile</FieldLabel>
                  <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
                </FieldContent>
                <Switch id="fmi-public" checked={field.input ?? false} onChange={field.onChange} />
              </Field>
            )}
          </FormischField>
          <Field orientation="horizontal">
            <Button
              onClick={() => {
                reset(form);
                setResult(undefined);
              }}
            >
              Reset
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </Field>
        </FieldGroup>
      </Form>
      <SubmitResult values={result} />
    </FormDemo>
  );
}

const formischCode = `import { useState } from "react";
import { Field as FormischField, Form, reset, useForm } from "@formisch/react";
import * as v from "valibot";
import {
  Button, Checkbox, DatePicker, Field, FieldContent, FieldDescription, FieldError,
  FieldGroup, FieldLabel, FieldLegend, FieldSet, Input, RadioGroup, RadioGroupItem,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Textarea,
} from "@vendlinc/vdc";

const schema = v.object({
  name: v.pipe(v.string(), v.minLength(2, "Name must be at least 2 characters.")),
  bio: v.pipe(
    v.string(),
    v.minLength(10, "Bio must be at least 10 characters."),
    v.maxLength(160, "Bio must be at most 160 characters."),
  ),
  role: v.pipe(v.string(), v.nonEmpty("Pick a role.")),
  notifications: v.pipe(v.array(v.string()), v.minLength(1, "Select at least one notification.")),
  plan: v.picklist(["free", "pro", "team"], "Choose a plan."),
  publicProfile: v.boolean(),
  birthday: v.pipe(v.date("Pick your birthday."), v.maxValue(new Date(), "Birthday must be in the past.")),
});

// roles, notificationOptions and plans are plain arrays, as in the react-hook-form page.

export function ProfileForm() {
  const [result, setResult] = useState<v.InferOutput<typeof schema>>();
  const form = useForm({
    schema,
    validate: "blur",
    revalidate: "input",
    // Fields left out (plan, birthday) start empty.
    initialInput: { name: "", bio: "", role: "", notifications: ["mentions"], publicProfile: false },
  });

  return (
    <Form of={form} onSubmit={(output) => setResult(output)}>
      <FieldGroup>
        <FormischField of={form} path={["name"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel htmlFor="fmi-name">Name</FieldLabel>
              <Input
                {...field.props}
                id="fmi-name"
                value={field.input ?? ""}
                aria-invalid={field.errors !== null}
                autoComplete="off"
              />
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </Field>
          )}
        </FormischField>
        <FormischField of={form} path={["bio"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel htmlFor="fmi-bio">Bio</FieldLabel>
              <Textarea
                {...field.props}
                id="fmi-bio"
                value={field.input ?? ""}
                aria-invalid={field.errors !== null}
                rows={3}
              />
              <FieldDescription>{(field.input ?? "").length}/160 characters.</FieldDescription>
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </Field>
          )}
        </FormischField>
        <FormischField of={form} path={["role"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel htmlFor="fmi-role">Role</FieldLabel>
              <Select value={field.input ?? ""} onValueChange={field.onChange}>
                <SelectTrigger id="fmi-role" aria-invalid={field.errors !== null}>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </Field>
          )}
        </FormischField>
        <FormischField of={form} path={["birthday"]}>
          {(field) => (
            <Field invalid={field.errors !== null}>
              <FieldLabel htmlFor="fmi-birthday">Birthday</FieldLabel>
              <DatePicker
                id="fmi-birthday"
                value={field.input}
                onValueChange={field.onChange}
                captionLayout="dropdown"
                startMonth={new Date(1940, 0)}
                endMonth={new Date()}
                disabledDays={{ after: new Date() }}
              />
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </Field>
          )}
        </FormischField>
        <FormischField of={form} path={["notifications"]}>
          {(field) => (
            <FieldSet>
              <FieldLegend variant="label">Notifications</FieldLegend>
              <FieldDescription>Choose what we email you about.</FieldDescription>
              <FieldGroup>
                {notificationOptions.map((option) => (
                  <Field key={option.id} orientation="horizontal" invalid={field.errors !== null}>
                    <Checkbox
                      id={"fmi-" + option.id}
                      aria-invalid={field.errors !== null}
                      checked={field.input?.includes(option.id) ?? false}
                      onCheckedChange={(checked) => {
                        const current = field.input ?? [];
                        field.onChange(
                          checked === true
                            ? [...current, option.id]
                            : current.filter((id) => id !== option.id),
                        );
                      }}
                    />
                    <FieldLabel htmlFor={"fmi-" + option.id}>{option.label}</FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </FieldSet>
          )}
        </FormischField>
        <FormischField of={form} path={["plan"]}>
          {(field) => (
            <FieldSet>
              <FieldLegend variant="label">Plan</FieldLegend>
              <RadioGroup
                value={field.input ?? ""}
                onValueChange={(value) => field.onChange(value as "free" | "pro" | "team")}
                aria-invalid={field.errors !== null}
              >
                {plans.map((plan) => (
                  <Field key={plan.id} orientation="horizontal" invalid={field.errors !== null}>
                    <RadioGroupItem
                      value={plan.id}
                      id={"fmi-plan-" + plan.id}
                      aria-invalid={field.errors !== null}
                    />
                    <FieldContent>
                      <FieldLabel htmlFor={"fmi-plan-" + plan.id}>{plan.title}</FieldLabel>
                      <FieldDescription>{plan.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </RadioGroup>
              {field.errors && <FieldError errors={field.errors.map((message) => ({ message }))} />}
            </FieldSet>
          )}
        </FormischField>
        <FormischField of={form} path={["publicProfile"]}>
          {(field) => (
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="fmi-public">Public profile</FieldLabel>
                <FieldDescription>Anyone with the link can see your profile.</FieldDescription>
              </FieldContent>
              <Switch id="fmi-public" checked={field.input ?? false} onChange={field.onChange} />
            </Field>
          )}
        </FormischField>
        <Field orientation="horizontal">
          <Button onClick={() => { reset(form); setResult(undefined); }}>Reset</Button>
          <Button type="submit" variant="primary">Save</Button>
        </Field>
      </FieldGroup>
      <pre>{result ? JSON.stringify(result, null, 2) : "Not submitted yet"}</pre>
    </Form>
  );
}`;

/* ── Shared patterns ────────────────────────────────────────────────────── */

function InvalidStateDemo() {
  return (
    <FieldGroup className="w-full max-w-[26rem]">
      <Field invalid>
        <FieldLabel htmlFor="inv-email">Email</FieldLabel>
        <Input
          id="inv-email"
          defaultValue="ada@"
          aria-invalid="true"
          aria-describedby="inv-email-error"
        />
        <FieldError id="inv-email-error">Enter a valid email address.</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="inv-note">Note</FieldLabel>
        <Textarea id="inv-note" defaultValue="Hi" rows={2} aria-invalid="true" />
        <FieldError>Note must be at least 10 characters.</FieldError>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="inv-role">Role</FieldLabel>
        <Select>
          <SelectTrigger id="inv-role" aria-invalid="true">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>Pick a role.</FieldError>
      </Field>
      <Field orientation="horizontal" invalid>
        <Checkbox id="inv-terms" aria-invalid="true" />
        <FieldContent>
          <FieldLabel htmlFor="inv-terms">I accept the terms</FieldLabel>
          <FieldError>You must accept the terms to continue.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}

const invalidCode = `<Field invalid>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" aria-invalid="true" aria-describedby="email-error" />
  <FieldError id="email-error">Enter a valid email address.</FieldError>
</Field>

<Field invalid>
  <FieldLabel htmlFor="role">Role</FieldLabel>
  <Select>
    <SelectTrigger id="role" aria-invalid="true">
      <SelectValue placeholder="Select a role" />
    </SelectTrigger>
    {/* ... */}
  </Select>
  <FieldError>Pick a role.</FieldError>
</Field>

<Field orientation="horizontal" invalid>
  <Checkbox id="terms" aria-invalid="true" />
  <FieldContent>
    <FieldLabel htmlFor="terms">I accept the terms</FieldLabel>
    <FieldError>You must accept the terms to continue.</FieldError>
  </FieldContent>
</Field>`;

type SummaryErrors = Partial<Record<"name" | "email" | "message", string>>;

function validateContact(values: { name: string; email: string; message: string }) {
  const errors: SummaryErrors = {};
  if (values.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  return errors;
}

function ErrorSummaryDemo() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<SummaryErrors>({});
  const [sent, setSent] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const labels = { name: "Name", email: "Email", message: "Message" } as const;
  const entries = Object.entries(errors) as Array<[keyof SummaryErrors, string]>;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateContact(values);
    setErrors(next);
    setSent(Object.keys(next).length === 0);
    // Move focus to the summary so screen readers announce it.
    if (Object.keys(next).length > 0) queueMicrotask(() => summary.current?.focus());
  }

  return (
    <form onSubmit={submit} noValidate className="grid w-full max-w-[26rem] gap-4">
      {entries.length > 0 && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className="vdc-solid-1 grid gap-2 rounded-[var(--radius-3)] p-4"
        >
          <FieldTitle>
            Fix {entries.length === 1 ? "this field" : "these fields"} to continue
          </FieldTitle>
          <ul className="m-0 grid gap-1 ps-5 text-[var(--state-failed)]">
            {entries.map(([name, message]) => (
              <li key={name}>
                <a
                  href={"#summary-" + name}
                  className="underline"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById("summary-" + name)?.focus();
                  }}
                >
                  {labels[name]}: {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <FieldGroup>
        <Field invalid={Boolean(errors.name)}>
          <FieldLabel htmlFor="summary-name">Name</FieldLabel>
          <Input
            id="summary-name"
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            aria-invalid={Boolean(errors.name)}
          />
          <FieldError>{errors.name}</FieldError>
        </Field>
        <Field invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="summary-email">Email</FieldLabel>
          <Input
            id="summary-email"
            type="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError>{errors.email}</FieldError>
        </Field>
        <Field invalid={Boolean(errors.message)}>
          <FieldLabel htmlFor="summary-message">Message</FieldLabel>
          <Textarea
            id="summary-message"
            rows={3}
            value={values.message}
            onChange={(event) => setValues({ ...values, message: event.target.value })}
            aria-invalid={Boolean(errors.message)}
          />
          <FieldError>{errors.message}</FieldError>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit" variant="primary">
            Send
          </Button>
          {sent && <FieldDescription role="status">Message sent.</FieldDescription>}
        </Field>
      </FieldGroup>
    </form>
  );
}

const summaryCode = `const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "message", string>>>({});
const summary = useRef<HTMLDivElement>(null);
const entries = Object.entries(errors);

function submit(event: React.FormEvent) {
  event.preventDefault();
  const next = validate(values);
  setErrors(next);
  // Move focus to the summary so screen readers announce it.
  if (Object.keys(next).length > 0) queueMicrotask(() => summary.current?.focus());
}

<form onSubmit={submit} noValidate>
  {entries.length > 0 && (
    <div ref={summary} tabIndex={-1} role="alert">
      <FieldTitle>Fix these fields to continue</FieldTitle>
      <ul>
        {entries.map(([name, message]) => (
          <li key={name}>
            {/* Each link focuses the field it names. */}
            <a href={"#field-" + name} onClick={(event) => {
              event.preventDefault();
              document.getElementById("field-" + name)?.focus();
            }}>
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )}
  <FieldGroup>
    <Field invalid={Boolean(errors.name)}>
      <FieldLabel htmlFor="field-name">Name</FieldLabel>
      <Input id="field-name" aria-invalid={Boolean(errors.name)} /* ... */ />
      <FieldError>{errors.name}</FieldError>
    </Field>
    {/* email, message ... */}
  </FieldGroup>
</form>`;

function DisabledDemo() {
  const [locked, setLocked] = useState(true);
  return (
    <div className="grid w-full max-w-[26rem] gap-4">
      <Field orientation="horizontal">
        <FieldLabel htmlFor="dis-lock">Lock the form</FieldLabel>
        <Switch id="dis-lock" checked={locked} onChange={setLocked} />
      </Field>
      <FieldSet disabled={locked}>
        <FieldLegend variant="label">Billing contact</FieldLegend>
        <FieldGroup>
          <Field disabled={locked}>
            <FieldLabel htmlFor="dis-name">Name</FieldLabel>
            <Input id="dis-name" defaultValue="Ada Lovelace" disabled={locked} />
            <FieldDescription>Shown on invoices.</FieldDescription>
          </Field>
          <Field disabled={locked}>
            <FieldLabel htmlFor="dis-role">Role</FieldLabel>
            <Select defaultValue="engineer" disabled={locked}>
              <SelectTrigger id="dis-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field orientation="horizontal" disabled={locked}>
            <Checkbox id="dis-copy" defaultChecked disabled={locked} />
            <FieldLabel htmlFor="dis-copy">Send me a copy of every invoice</FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}

const disabledCode = `// A disabled <fieldset> disables every native control inside it.
// Field dims its label and description; the control still needs its own disabled prop
// when it is not a native input (Radix Select, Checkbox, Switch).
<FieldSet disabled={locked}>
  <FieldLegend variant="label">Billing contact</FieldLegend>
  <FieldGroup>
    <Field disabled={locked}>
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input id="name" defaultValue="Ada Lovelace" disabled={locked} />
      <FieldDescription>Shown on invoices.</FieldDescription>
    </Field>
    <Field orientation="horizontal" disabled={locked}>
      <Checkbox id="copy" defaultChecked disabled={locked} />
      <FieldLabel htmlFor="copy">Send me a copy of every invoice</FieldLabel>
    </Field>
  </FieldGroup>
</FieldSet>`;

const emailsSchema = z.object({
  emails: z
    .array(
      z.object({
        address: z
          .string()
          .min(1, "Enter an email address.")
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address."),
      }),
    )
    .min(1, "Add at least one email address.")
    .max(4, "You can add up to 4 email addresses."),
});

type EmailsValues = z.infer<typeof emailsSchema>;

function ArrayFieldDemo() {
  const [result, setResult] = useState<EmailsValues>();
  const form = useRhf<EmailsValues>({
    resolver: zodResolver(emailsSchema, ["emails"]),
    mode: "onTouched",
    defaultValues: { emails: [{ address: "ada@example.com" }] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "emails" });
  const rootError = form.formState.errors.emails?.root;

  return (
    <FormDemo>
      <form onSubmit={form.handleSubmit(setResult)} noValidate>
        <FieldSet>
          <FieldLegend variant="label">Email addresses</FieldLegend>
          <FieldDescription>Add up to 4 addresses where we can reach you.</FieldDescription>
          <FieldGroup>
            {fields.map((item, index) => (
              <Controller
                key={item.id}
                name={`emails.${index}.address`}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={"arr-" + index} className="vdc-sr-only">
                      Email address {index + 1}
                    </FieldLabel>
                    <div className="flex items-center gap-2">
                      <Input
                        {...field}
                        id={"arr-" + index}
                        className="flex-1"
                        aria-invalid={fieldState.invalid}
                        placeholder="name@example.com"
                      />
                      {fields.length > 1 && (
                        <IconButton
                          label={"Remove email " + (index + 1)}
                          onClick={() => remove(index)}
                        >
                          <X aria-hidden="true" />
                        </IconButton>
                      )}
                    </div>
                    <FieldError errors={[fieldState.error]} />
                  </Field>
                )}
              />
            ))}
          </FieldGroup>
          <FieldError errors={[rootError]} />
          <Field orientation="horizontal">
            <Button
              icon={<Plus aria-hidden="true" />}
              disabled={fields.length >= 4}
              onClick={() => append({ address: "" })}
            >
              Add address
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </Field>
        </FieldSet>
      </form>
      <SubmitResult values={result} />
    </FormDemo>
  );
}

const arrayCode = `import { Controller, useFieldArray, useForm } from "react-hook-form";

const schema = z.object({
  emails: z
    .array(z.object({
      address: z.string().min(1, "Enter an email address.").email("Enter a valid email address."),
    }))
    .min(1, "Add at least one email address.")
    .max(4, "You can add up to 4 email addresses."),
});

const form = useForm<z.infer<typeof schema>>({
  resolver: zodResolver(schema),
  defaultValues: { emails: [{ address: "ada@example.com" }] },
});
const { fields, append, remove } = useFieldArray({ control: form.control, name: "emails" });

<FieldSet>
  <FieldLegend variant="label">Email addresses</FieldLegend>
  <FieldDescription>Add up to 4 addresses where we can reach you.</FieldDescription>
  <FieldGroup>
    {fields.map((item, index) => (
      <Controller
        key={item.id}  // not the index: the id keeps state with its row
        name={"emails." + index + ".address"}
        control={form.control}
        render={({ field, fieldState }) => (
          <Field invalid={fieldState.invalid}>
            <FieldLabel htmlFor={"email-" + index} className="sr-only">Email address {index + 1}</FieldLabel>
            <div className="flex items-center gap-2">
              <Input {...field} id={"email-" + index} aria-invalid={fieldState.invalid} />
              {fields.length > 1 && (
                <IconButton label={"Remove email " + (index + 1)} onClick={() => remove(index)}>
                  <X aria-hidden="true" />
                </IconButton>
              )}
            </div>
            <FieldError errors={[fieldState.error]} />
          </Field>
        )}
      />
    ))}
  </FieldGroup>
  <FieldError errors={[form.formState.errors.emails?.root]} />
  <Button disabled={fields.length >= 4} onClick={() => append({ address: "" })}>Add address</Button>
</FieldSet>

// TanStack Form: <form.Field name="emails" mode="array"> with field.pushValue / field.removeValue.
// Formisch: <FieldArray of={form} path={["emails"]}> with insert / remove / move / swap.`;

function HorizontalDemo() {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  return (
    <FieldGroup className="w-full max-w-[32rem]">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="hor-push">Push notifications</FieldLabel>
          <FieldDescription>Alerts on this device when someone mentions you.</FieldDescription>
        </FieldContent>
        <Switch id="hor-push" checked={push} onChange={setPush} />
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="hor-email">Email digest</FieldLabel>
          <FieldDescription>One summary every Monday morning.</FieldDescription>
        </FieldContent>
        <Switch id="hor-email" checked={email} onChange={setEmail} />
      </Field>
      <FieldSeparator>Display</FieldSeparator>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="hor-name">Display name</FieldLabel>
          <FieldDescription>
            Stacks in narrow containers, sits beside the control in wide ones.
          </FieldDescription>
        </FieldContent>
        <Input id="hor-name" defaultValue="Ada" className="min-w-[10rem]" />
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="hor-terms" />
        <FieldLabel htmlFor="hor-terms">Remember me on this device</FieldLabel>
      </Field>
    </FieldGroup>
  );
}

const horizontalCode = `<FieldGroup>
  <Field orientation="horizontal">
    <FieldContent>
      <FieldLabel htmlFor="push">Push notifications</FieldLabel>
      <FieldDescription>Alerts on this device when someone mentions you.</FieldDescription>
    </FieldContent>
    <Switch id="push" checked={push} onChange={setPush} />
  </Field>

  <FieldSeparator>Display</FieldSeparator>

  {/* "responsive" stacks in narrow containers and goes horizontal from 32rem up. */}
  <Field orientation="responsive">
    <FieldContent>
      <FieldLabel htmlFor="name">Display name</FieldLabel>
      <FieldDescription>Stacks in narrow containers, sits beside the control in wide ones.</FieldDescription>
    </FieldContent>
    <Input id="name" defaultValue="Ada" />
  </Field>

  {/* A checkbox or radio reads best with its label on the same row, control first. */}
  <Field orientation="horizontal">
    <Checkbox id="remember" />
    <FieldLabel htmlFor="remember">Remember me on this device</FieldLabel>
  </Field>
</FieldGroup>`;

/* ── Docs ───────────────────────────────────────────────────────────────── */

export const formsDocs: Doc[] = [
  {
    id: "react-hook-form",
    group: "Forms",
    title: "React Hook Form",
    intro:
      "Build the same profile form with react-hook-form and zod 4. Controller connects each VDC control, fieldState.invalid drives Field and aria-invalid, and FieldError prints the message. The demo validates for real and shows the submitted values instead of calling a server.",
    sections: [
      {
        id: "profile",
        title: "Profile form",
        note: "Text input, textarea, select, date picker, checkbox group, radio group and switch. Fields validate on blur, then on every change. This repo does not install @hookform/resolvers, so the demo uses a 15-line zod resolver from the book helpers; in your app use zodResolver from @hookform/resolvers/zod as the sample shows.",
        demo: <RhfProfileForm />,
        code: rhfCode,
      },
      {
        id: "anatomy",
        title: "How a field connects",
        note: "Native inputs take the spread field props. Controls without a native ref or onChange (Select, Checkbox, RadioGroup, Switch, DatePicker) read field.value and call field.onChange.",
        demo: (
          <p className="m-0 max-w-[32rem] text-[var(--ink-2)]">
            Input and Textarea: <code>{"{...field}"}</code>. Select, RadioGroup, DatePicker:{" "}
            <code>value</code> and <code>onValueChange</code>. Checkbox: <code>checked</code> and{" "}
            <code>onCheckedChange</code>. Switch: <code>checked</code> and <code>onChange</code>.
          </p>
        ),
        code: `<Controller
  name="name"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field invalid={fieldState.invalid}>
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input {...field} id="name" aria-invalid={fieldState.invalid} />
      <FieldError errors={[fieldState.error]} />
    </Field>
  )}
/>`,
      },
    ],
    props: [
      {
        name: "Field invalid",
        type: "boolean",
        note: "Set from fieldState.invalid. Turns the label and control red.",
      },
      {
        name: "FieldError errors",
        type: "Array<{ message?: string } | undefined>",
        note: "Pass [fieldState.error]. Renders nothing when empty.",
      },
      {
        name: "Control aria-invalid",
        type: "boolean",
        note: "Set on Input, Textarea, SelectTrigger, Checkbox, RadioGroup and RadioGroupItem for assistive tech.",
      },
      {
        name: "useForm mode",
        type: '"onTouched" | "onChange" | "onBlur" | "onSubmit"',
        fallback: '"onSubmit"',
        note: "When the first validation runs. The demo uses onTouched.",
      },
    ],
  },
  {
    id: "tanstack-form",
    group: "Forms",
    title: "TanStack Form",
    intro:
      "The same profile form with @tanstack/react-form and zod 4. The schema goes straight into validators.onChange because zod implements Standard Schema; form.Field gives each control its value, handlers and meta.",
    sections: [
      {
        id: "profile",
        title: "Profile form",
        note: "A field shows its error once it is touched and invalid. handleSubmit touches every field, so pressing Save on an empty form shows all messages. Select, radio, checkbox and date changes call handleBlur so they count as touched.",
        demo: <TanstackProfileForm />,
        code: tanstackCode,
      },
    ],
    props: [
      {
        name: "Field invalid",
        type: "boolean",
        note: "isTouched && !isValid from field.state.meta.",
      },
      {
        name: "FieldError errors",
        type: "Array<{ message?: string } | undefined>",
        note: "Pass field.state.meta.errors. Standard Schema issues already have a message.",
      },
      {
        name: "validators.onChange",
        type: "Standard Schema | (({ value }) => error)",
        note: "Validates on every change. onBlur and onSubmit work the same way.",
      },
      {
        name: "field.handleChange / handleBlur",
        type: "(value) => void / () => void",
        note: "Write the value and mark the field touched.",
      },
    ],
  },
  {
    id: "formisch",
    group: "Forms",
    title: "Formisch",
    intro:
      "The same profile form with @formisch/react and valibot. There is no resolver: the schema is passed to useForm, and Field gives each control its input, errors and props. Formisch's Field is imported as FormischField so it does not clash with VDC Field.",
    sections: [
      {
        id: "profile",
        title: "Profile form",
        note: "First validation runs on blur, then on every input. Native inputs spread field.props; the other controls read field.input and call field.onChange. Formisch does not export a button for reset; call the reset function with the form.",
        demo: <FormischProfileForm />,
        code: formischCode,
      },
    ],
    props: [
      {
        name: "Field invalid",
        type: "boolean",
        note: "field.errors !== null.",
      },
      {
        name: "FieldError errors",
        type: "Array<{ message?: string }>",
        note: "Map the string array: field.errors.map((message) => ({ message })).",
      },
      {
        name: "useForm validate / revalidate",
        type: '"initial" | "blur" | "input" | "submit"',
        fallback: '"submit" / "input"',
        note: "When the first and the following validations run.",
      },
      {
        name: "Form onSubmit",
        type: "(output, event) => void",
        note: "Called only when the schema passes. Output is typed from the schema.",
      },
    ],
  },
  {
    id: "form-patterns",
    group: "Forms",
    title: "Form patterns",
    intro:
      "Patterns that do not depend on the form library: marking a field invalid, summarising errors, disabling fields, repeating fields and laying out a row horizontally.",
    sections: [
      {
        id: "invalid",
        title: "Invalid state",
        note: "Two attributes: invalid on Field (a data-invalid attribute that colours the label and the sunken control) and aria-invalid on the control itself so screen readers announce it. Link a control to its message with aria-describedby when the message is not inside the same Field.",
        demo: <InvalidStateDemo />,
        code: invalidCode,
      },
      {
        id: "summary",
        title: "Error summary",
        note: "Submit the empty form. The summary takes focus, and each link jumps to the field it names. Keep the inline errors too: the summary only helps people find them.",
        demo: <ErrorSummaryDemo />,
        code: summaryCode,
      },
      {
        id: "disabled",
        title: "Disabled fields",
        note: "Disabled uses 45% opacity and drops the field from tab order. A native fieldset disabled covers native controls; give Radix controls their own disabled prop.",
        demo: <DisabledDemo />,
        code: disabledCode,
      },
      {
        id: "array",
        title: "Array fields",
        note: "react-hook-form's useFieldArray with one Controller per row. Remove the first row's address, add rows until the limit, or save invalid addresses to see row and list errors.",
        demo: <ArrayFieldDemo />,
        code: arrayCode,
      },
      {
        id: "horizontal",
        title: "Horizontal layout",
        note: "orientation sets the row direction. Switches put the text left and the control right; checkboxes and radios put the control first.",
        demo: <HorizontalDemo />,
        code: horizontalCode,
      },
    ],
    props: [
      {
        name: "Field orientation",
        type: '"vertical" | "horizontal" | "responsive"',
        fallback: '"vertical"',
        note: "Responsive turns horizontal once the FieldGroup is 32rem wide.",
      },
      { name: "Field invalid", type: "boolean", note: "Sets data-invalid on the field." },
      {
        name: "Field disabled",
        type: "boolean",
        note: "Dims the field. The control needs its own disabled.",
      },
      {
        name: "FieldError errors",
        type: "Array<{ message?: string } | undefined>",
        note: "Messages are de-duplicated. Children replace the list.",
      },
    ],
  },
];
