import {
  createContext,
  useContext,
  useRef,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import { cx } from "../../cx";
import { useControllable } from "./hooks";

type TreeContextValue = {
  expanded: Set<string>;
  selectedPath?: string;
  toggle: (path: string) => void;
  select: (path: string) => void;
};

const TreeContext = createContext<TreeContextValue>({
  expanded: new Set(),
  toggle: () => {},
  select: () => {},
});

const emptySet = new Set<string>();

export type FileTreeProps = Omit<ComponentProps<"div">, "onSelect"> & {
  expanded?: Set<string>;
  defaultExpanded?: Set<string>;
  selectedPath?: string;
  onSelect?: (path: string) => void;
  onExpandedChange?: (expanded: Set<string>) => void;
};

/** A file and folder list. Arrow keys move between rows, Right and Left open and close folders. */
export function FileTree({
  expanded,
  defaultExpanded = emptySet,
  selectedPath,
  onSelect,
  onExpandedChange,
  className,
  onKeyDown,
  ...rest
}: FileTreeProps) {
  const [open, setOpen] = useControllable({
    value: expanded,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange,
  });
  const root = useRef<HTMLDivElement>(null);

  const toggle = (path: string) => {
    const next = new Set(open);
    if (next.has(path)) next.delete(path);
    else next.add(path);
    setOpen(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const items = Array.from(
      root.current?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? [],
    );
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (index < 0) return;
    const current = items[index];
    if (!current) return;
    if (event.key === "ArrowDown") items[Math.min(index + 1, items.length - 1)]?.focus();
    else if (event.key === "ArrowUp") items[Math.max(index - 1, 0)]?.focus();
    else if (event.key === "Home") items[0]?.focus();
    else if (event.key === "End") items[items.length - 1]?.focus();
    else if (event.key === "ArrowRight" && current.getAttribute("aria-expanded") === "false")
      current.click();
    else if (event.key === "ArrowLeft" && current.getAttribute("aria-expanded") === "true")
      current.click();
    else return;
    event.preventDefault();
  };

  return (
    <TreeContext.Provider
      value={{ expanded: open, selectedPath, toggle, select: (path) => onSelect?.(path) }}
    >
      <div
        role="tree"
        {...rest}
        ref={root}
        onKeyDown={handleKeyDown}
        className={cx("vdc-file-tree", className)}
      />
    </TreeContext.Provider>
  );
}

export type FileTreeFolderProps = Omit<ComponentProps<"div">, "children"> & {
  path: string;
  name: string;
  children?: ReactNode;
};

export function FileTreeFolder({ path, name, className, children, ...rest }: FileTreeFolderProps) {
  const { expanded, selectedPath, toggle, select } = useContext(TreeContext);
  const isOpen = expanded.has(path);
  return (
    <div role="none" {...rest} className={cx("vdc-file-tree-folder", className)}>
      <button
        type="button"
        role="treeitem"
        aria-expanded={isOpen}
        aria-selected={selectedPath === path}
        className="vdc-file-tree-row"
        onClick={() => {
          toggle(path);
          select(path);
        }}
      >
        <ChevronRight className="vdc-file-tree-chevron" aria-hidden="true" data-open={isOpen} />
        <FileTreeIcon>
          {isOpen ? <FolderOpen aria-hidden="true" /> : <Folder aria-hidden="true" />}
        </FileTreeIcon>
        <FileTreeName>{name}</FileTreeName>
      </button>
      {isOpen ? (
        <div role="group" className="vdc-file-tree-group">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export type FileTreeFileProps = Omit<ComponentProps<"div">, "children"> & {
  path: string;
  name: string;
  icon?: ReactNode;
  /** Extra content after the name, such as `FileTreeActions`. */
  children?: ReactNode;
};

export function FileTreeFile({
  path,
  name,
  icon,
  className,
  children,
  ...rest
}: FileTreeFileProps) {
  const { selectedPath, select } = useContext(TreeContext);
  return (
    <div {...rest} role="none" className={cx("vdc-file-tree-file", className)}>
      <button
        type="button"
        role="treeitem"
        aria-selected={selectedPath === path}
        className="vdc-file-tree-row"
        onClick={() => select(path)}
      >
        <span className="vdc-file-tree-spacer" aria-hidden="true" />
        <FileTreeIcon>{icon ?? <File aria-hidden="true" />}</FileTreeIcon>
        <FileTreeName>{name}</FileTreeName>
      </button>
      {children}
    </div>
  );
}

export function FileTreeIcon({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-file-tree-icon", className)} />;
}

export function FileTreeName({ className, ...rest }: ComponentProps<"span">) {
  return <span {...rest} className={cx("vdc-file-tree-name", className)} />;
}

/** Action buttons beside a row. Clicks do not select the row. */
export function FileTreeActions({ className, onClick, ...rest }: ComponentProps<"span">) {
  return (
    <span
      {...rest}
      className={cx("vdc-file-tree-actions", className)}
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
    />
  );
}
