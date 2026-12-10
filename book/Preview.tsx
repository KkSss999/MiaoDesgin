import { useEffect, useMemo, useRef, useState } from "react";
import { Input, Segmented, Toaster } from "miaodesgin";
import { useTheme, type ThemeChoice } from "./theme";
import { foundationDocs } from "./pages/foundations";
import { coreDocs } from "./docs/core";
import { formsADocs } from "./docs/forms-a";
import { formsBDocs } from "./docs/forms-b";
import { navDocs } from "./docs/nav";
import { overlayDocs } from "./docs/overlay";
import { feedbackDocs } from "./docs/feedback";
import { displayDocs } from "./docs/display";
import { miscDocs } from "./docs/misc";
import { formsDocs } from "./docs/forms";
import { aiChatADocs } from "./docs/ai-chat-a";
import { aiChatBDocs } from "./docs/ai-chat-b";
import { aiCodeDocs } from "./docs/ai-code";
import { aiVoiceDocs } from "./docs/ai-voice";
import { aiWorkflowDocs } from "./docs/ai-workflow";
import { Example, PropsTable } from "./pages/Example";
import type { Doc } from "./pages/types";
import "./preview.css";

const docs: Doc[] = [
  ...foundationDocs,
  ...coreDocs,
  ...formsADocs,
  ...formsBDocs,
  ...navDocs,
  ...overlayDocs,
  ...feedbackDocs,
  ...displayDocs,
  ...miscDocs,
  ...formsDocs,
  ...aiChatADocs,
  ...aiChatBDocs,
  ...aiCodeDocs,
  ...aiVoiceDocs,
  ...aiWorkflowDocs,
];
const groups = [
  "Foundations",
  "Form & Input",
  "Layout & Navigation",
  "Overlays & Dialogs",
  "Feedback & Status",
  "Display & Media",
  "Misc",
  "Forms",
  "AI Elements: Chat",
  "AI Elements: Reasoning & Agents",
  "AI Elements: Code",
  "AI Elements: Voice",
  "AI Elements: Workflow",
] as const;

const themes = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

function fromHash(): Doc {
  const id = location.hash.replace(/^#\/?/, "");
  return docs.find((doc) => doc.id === id) ?? docs[0]!;
}

/** The VDC book: foundations and components, one page each, picked by the URL hash. */
export function Preview() {
  const [theme, setTheme] = useTheme();
  const [doc, setDoc] = useState<Doc>(fromHash);
  const [active, setActive] = useState("");
  const [search, setSearch] = useState("");
  const article = useRef<HTMLElement>(null);

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return groups.flatMap((group) => {
      const entries = docs
        .filter(
          (entry) =>
            entry.group === group &&
            (!query ||
              [entry.title, entry.id, entry.group].some((value) =>
                value.toLocaleLowerCase().includes(query),
              )),
        )
        .sort((x, y) => (group === "Foundations" ? 0 : x.title.localeCompare(y.title)));
      return entries.length ? [{ group, entries }] : [];
    });
  }, [search]);

  useEffect(() => {
    const sync = () => setDoc(fromHash());
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const toc = useMemo(
    () => [
      ...doc.sections.map((section) => ({ id: section.id, title: section.title })),
      ...(doc.props ? [{ id: "api", title: "Props" }] : []),
    ],
    [doc],
  );

  useEffect(() => {
    scrollTo({ top: 0 });
    setActive(toc[0]?.id ?? "");
  }, [doc, toc]);

  // The heading nearest the top of the page marks where the reader is.
  useEffect(() => {
    const heads = [...(article.current?.querySelectorAll<HTMLElement>("[data-toc]") ?? [])];
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive((hit.target as HTMLElement).dataset.toc ?? "");
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    heads.forEach((head) => observer.observe(head));
    return () => observer.disconnect();
  }, [doc]);

  return (
    <>
      <div className="bk">
        <nav className="bk-side" aria-label="Contents">
          <div className="bk-brand">
            <span className="vdc-label">MiaoDesgin</span>
            <strong>MiaoDesgin</strong>
          </div>
          <Segmented<ThemeChoice>
            label="Theme"
            size="sm"
            className="bk-theme"
            options={themes}
            value={theme}
            onChange={setTheme}
          />
          <Input
            type="search"
            className="bk-search"
            aria-label="Find a component"
            placeholder="Find a component"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
          />
          {filteredGroups.length === 0 ? (
            <p className="bk-search-empty" role="status">
              No components found.
            </p>
          ) : null}
          {filteredGroups.map(({ group, entries }) => (
            <div key={group} className="bk-group">
              <span className="vdc-label">{group}</span>
              {entries.map((entry) => (
                <a
                  key={entry.id}
                  href={`#/${entry.id}`}
                  className="bk-link"
                  aria-current={entry.id === doc.id ? "page" : undefined}
                >
                  {entry.title}
                </a>
              ))}
            </div>
          ))}
        </nav>

        <article className="bk-main" ref={article}>
          <p className="vdc-label">{doc.group}</p>
          <h1 className="bk-title">{doc.title}</h1>
          <p className="bk-intro">{doc.intro}</p>
          {doc.sections.map((section) => (
            <section key={`${doc.id}-${section.id}`} className="bk-section">
              <h2 id={`s-${section.id}`} data-toc={section.id}>
                {section.title}
              </h2>
              {section.note ? <p className="bk-note">{section.note}</p> : null}
              <Example code={section.code} stage={section.stage}>
                {section.demo}
              </Example>
            </section>
          ))}
          {doc.props ? (
            <section className="bk-section">
              <h2 id="s-api" data-toc="api">
                Props
              </h2>
              <PropsTable rows={doc.props} />
            </section>
          ) : null}
        </article>

        <aside className="bk-toc" aria-label="On this page">
          <span className="vdc-label">On this page</span>
          {toc.map((item) => (
            <a
              key={item.id}
              href={`#/${doc.id}`}
              className="bk-link"
              aria-current={item.id === active ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(`s-${item.id}`)?.scrollIntoView();
                setActive(item.id);
              }}
            >
              {item.title}
            </a>
          ))}
        </aside>
      </div>
      <Toaster />
    </>
  );
}
