import { useEffect, useState } from "react";
import type { Doc } from "./types";
import "./foundations.css";

const backgrounds = [
  ["--bg-1", "Window"],
  ["--bg-2", "Hover, sidebar"],
  ["--bg-3", "Selected, fields"],
  ["--bg-4", "Drop, focus (brand tint)"],
  ["--bg-5", "Brand orange, no text"],
] as const;

const inks = [
  ["--ink-1", "Body, titles"],
  ["--ink-2", "Secondary text"],
  ["--ink-3", "Time, placeholder"],
] as const;

const states = [
  ["--state-running", "Running"],
  ["--state-waiting", "Waiting"],
  ["--state-done", "Done"],
  ["--state-failed", "Failed"],
  ["--state-unknown", "Unconfirmed"],
] as const;

const sizes = [
  ["2xl", "32", "What should Miao do today?"],
  ["xl", "22", "Work library"],
  ["lg", "16", "Daily store review"],
  ["md", "14", "Read yesterday's report, sum up sales and refunds, then write a short conclusion."],
  ["sm", "13", "Updated Dec 5, 09:30"],
  ["xs", "11", "FIELD LABEL"],
] as const;

const radii = [
  ["--radius-1", 4],
  ["--radius-2", 8],
  ["--radius-3", 12],
  ["--radius-4", 16],
] as const;

const depths = [
  ["sunken", "vdc-sunken", "Fields, tracks"],
  ["solid 1", "vdc-solid-1", "Buttons, thumbs"],
  ["solid 2", "vdc-solid-2", "Cards, selected items"],
  ["solid 3", "vdc-solid-3", "Menus, dialogs"],
] as const;

const colorNames = [...backgrounds, ...inks, ...states].map(([name]) => name);

/** Reads token values from the page, so the book shows what the current theme resolves to. */
function useResolved(names: readonly string[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      setValues(
        Object.fromEntries(names.map((name) => [name, style.getPropertyValue(name).trim()])),
      );
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, [names]);
  return values;
}

function Steps() {
  const colors = useResolved(colorNames);
  return (
    <div className="tp-steps">
      {backgrounds.map(([name, use]) => (
        <figure key={name} className="tp-step">
          <div className="tp-step-fill" style={{ background: `var(${name})` }} />
          <figcaption>
            <span className="vdc-num tp-hex">{colors[name]}</span>
            <span>{name.slice(2)}</span>
            <span>{use}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Inks() {
  const colors = useResolved(colorNames);
  return (
    <ul className="tp-list">
      {inks.map(([name, use]) => (
        <li key={name} style={{ color: `var(${name})` }}>
          <span>{use}</span>
          <span className="vdc-num tp-hex">{colors[name]}</span>
        </li>
      ))}
    </ul>
  );
}

function States() {
  const colors = useResolved(colorNames);
  return (
    <ul className="tp-list">
      {states.map(([name, label]) => (
        <li key={name}>
          <span className="tp-state">
            <i
              data-ring={name === "--state-unknown" ? "" : undefined}
              style={{ color: `var(${name})` }}
            />
            {label}
          </span>
          <span className="vdc-num tp-hex">{colors[name]}</span>
        </li>
      ))}
    </ul>
  );
}

function Viewport() {
  const [size, setSize] = useState({ width: 0, root: "" });
  useEffect(() => {
    const read = () =>
      setSize({ width: innerWidth, root: getComputedStyle(document.documentElement).fontSize });
    read();
    addEventListener("resize", read);
    return () => removeEventListener("resize", read);
  }, []);
  return (
    <ul className="tp-list">
      <li>
        <span>Window width</span>
        <span className="vdc-num">{size.width}px</span>
      </li>
      <li>
        <span>Root size</span>
        <span className="vdc-num">{size.root}</span>
      </li>
    </ul>
  );
}

const spaces = [1, 2, 3, 4, 5, 6, 7] as const;

export const foundationDocs: Doc[] = [
  {
    id: "color",
    group: "Foundations",
    title: "Color",
    intro:
      "Five background steps, three text levels and five states. Steps 1 to 3 are one neutral family, step 4 is a tint toward the brand, step 5 is the brand orange. Never put text on the orange.",
    sections: [
      {
        id: "steps",
        title: "Background steps",
        note: "Light and dark share the same variable names. Only the values change.",
        demo: <Steps />,
        code: `<div className="bg-bg-1" />  /* window */
<div className="bg-bg-2" />  /* hover, sidebar */
<div className="bg-bg-3" />  /* selected, fields */
<div className="bg-bg-4" />  /* drop, focus */
<div className="bg-bg-5" />  /* brand orange */`,
      },
      {
        id: "ink",
        title: "Text levels",
        demo: <Inks />,
        code: `<p className="text-ink-1">Body</p>
<p className="text-ink-2">Secondary</p>
<p className="text-ink-3">Time, placeholder</p>`,
      },
      {
        id: "state",
        title: "State colors",
        note: "A state always carries words. The color only repeats them.",
        demo: <States />,
        code: `<Status kind="running">Miao is working</Status>`,
      },
      {
        id: "derive",
        title: "Derivation",
        note: "Components never hard-code a color. Raised and sunken fills, shadows, rings and glass are all derived from the five steps plus two channels, --shade and --hilite.",
        demo: (
          <ul className="tp-list">
            <li>
              <span>Shadows, rings</span>
              <span className="vdc-num">rgb(var(--shade) / α)</span>
            </li>
            <li>
              <span>Top highlight</span>
              <span className="vdc-num">rgb(var(--hilite) / α)</span>
            </li>
            <li>
              <span>Raised fill</span>
              <span className="vdc-num">--bg-raised → --fill-fall</span>
            </li>
            <li>
              <span>Sunken fill</span>
              <span className="vdc-num">--sunken-base, darkened</span>
            </li>
          </ul>
        ),
      },
    ],
  },
  {
    id: "type",
    group: "Foundations",
    title: "Type",
    intro:
      "System native fonts. Mono is only for small labels and numbers. Six sizes, with 14px body text at 1920px wide.",
    sections: [
      {
        id: "scale",
        title: "Sizes",
        demo: (
          <ul className="tp-type">
            {sizes.map(([name, px, sample]) => (
              <li key={name}>
                <span className="vdc-num tp-meta">{px}</span>
                <span className={`tp-type-${name}`}>{sample}</span>
              </li>
            ))}
          </ul>
        ),
        code: `<h1 className="text-2xl font-semibold">What should Miao do today?</h1>
<p className="text-md">Body</p>
<span className="vdc-label">Field label</span>
<span className="vdc-num">09:30</span>`,
      },
      {
        id: "scaling",
        title: "Scaling",
        note: "Every size is in rem. The root size follows the window width: 13px up to 1280, 14px at 1920, 16px from 3200.",
        demo: <Viewport />,
      },
    ],
  },
  {
    id: "space",
    group: "Foundations",
    title: "Spacing and radius",
    intro: "Spacing moves in 4px steps. There are four radii. Only the switch is fully round.",
    sections: [
      {
        id: "spacing",
        title: "Spacing",
        demo: (
          <ul className="tp-space">
            {spaces.map((step) => (
              <li key={step}>
                <span className="vdc-num tp-meta">{step}</span>
                <span className="tp-space-bar" style={{ width: `var(--space-${step})` }} />
              </li>
            ))}
          </ul>
        ),
        code: `<div className="p-4 gap-3" />  /* 16px padding, 12px gap */`,
      },
      {
        id: "radius",
        title: "Radius",
        demo: (
          <div className="tp-radii">
            {radii.map(([name, px]) => (
              <div key={name} className="tp-radius" style={{ borderRadius: `var(${name})` }}>
                <span className="vdc-num">{px}</span>
              </div>
            ))}
          </div>
        ),
        code: `<div className="rounded-2" />  /* 8px: buttons, fields */
<div className="rounded-3" />  /* 12px: cards */`,
      },
    ],
  },
  {
    id: "depth",
    group: "Foundations",
    title: "Depth",
    intro:
      "Every raised level stacks a soft gradient, a top inner light, a bottom inner shade, a hairline ring and two soft shadows. Pressing sinks it.",
    sections: [
      {
        id: "levels",
        title: "Four levels",
        demo: (
          <div className="tp-depths">
            {depths.map(([name, className, use]) => (
              <div key={name} className={`tp-depth ${className}`}>
                <span className="vdc-label">{name}</span>
                <span className="tp-meta">{use}</span>
              </div>
            ))}
          </div>
        ),
        stage: "inset",
        code: `<div className="vdc-solid-2 rounded-3" />
<div className="vdc-sunken rounded-2" />`,
      },
    ],
  },
  {
    id: "glass",
    group: "Foundations",
    title: "Liquid glass",
    intro:
      "A reserve material. Use it only for small surfaces floating over content: popovers, docks, toolbars. At most two layers per screen, and never glass on glass. It falls back to a solid fill when blur is unsupported or reduced transparency is on. Measure frame time on a real desktop before using it.",
    sections: [
      {
        id: "glass",
        title: "Glass",
        demo: (
          <div className="tp-glass-stage">
            <span className="tp-blob tp-blob-a" aria-hidden="true" />
            <span className="tp-blob tp-blob-b" aria-hidden="true" />
            <span className="tp-blob tp-blob-c" aria-hidden="true" />
            <div className="tp-glass vdc-glass">
              <span className="vdc-label">glass</span>
              <p className="tp-glass-title">Daily store review</p>
              <p className="tp-meta">A small surface floating over content.</p>
            </div>
            <div className="tp-glass tp-glass-pill vdc-glass">
              <span>Home</span>
              <span>Work library</span>
              <span>Assets</span>
            </div>
          </div>
        ),
        stage: "inset",
        code: `<Card glass>…</Card>
<div className="vdc-glass rounded-3" />`,
      },
    ],
  },
];
