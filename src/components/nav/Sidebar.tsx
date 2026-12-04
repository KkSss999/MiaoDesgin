import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Slot } from "radix-ui";
import { PanelLeft } from "lucide-react";
import { cx } from "../../cx";
import { Tooltip, TooltipContent, TooltipTrigger } from "../overlay/Tooltip";

type SidebarContextValue = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

/** Reads the sidebar state and its controls. Call it below a `SidebarProvider`. */
export function useSidebar() {
  const context = use(SidebarContext);
  if (!context) throw new Error("useSidebar must be used inside a SidebarProvider.");
  return context;
}

export type SidebarProviderProps = ComponentProps<"div"> & {
  /** Initial state when uncontrolled. Defaults to open. */
  defaultOpen?: boolean;
  /** Controlled state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** Holds the open state and lays the sidebar and `SidebarInset` side by side. It fills its parent. */
export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  children,
  ...rest
}: SidebarProviderProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;

  const setOpen = useCallback(
    (value: boolean) => {
      if (openProp === undefined) setInner(value);
      onOpenChange?.(value);
    },
    [openProp, onOpenChange],
  );
  const toggleSidebar = useCallback(() => setOpen(!open), [open, setOpen]);

  // Ctrl or Cmd + B toggles the sidebar, as in shadcn.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "b" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleSidebar]);

  const value = useMemo<SidebarContextValue>(
    () => ({ state: open ? "expanded" : "collapsed", open, setOpen, toggleSidebar }),
    [open, setOpen, toggleSidebar],
  );

  return (
    <SidebarContext value={value}>
      <div {...rest} className={cx("vdc-sidebar-wrapper", className)}>
        {children}
      </div>
    </SidebarContext>
  );
}

export type SidebarProps = ComponentProps<"div"> & {
  side?: "left" | "right";
  /** `sidebar` is flush with the edge, `floating` is a raised card, `inset` pairs with `SidebarInset`. */
  variant?: "sidebar" | "floating" | "inset";
  /** `offcanvas` slides away, `icon` shrinks to icons, `none` never collapses. */
  collapsible?: "offcanvas" | "icon" | "none";
};

export function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...rest
}: SidebarProps) {
  const { state } = useSidebar();
  const collapsed = state === "collapsed" && collapsible !== "none";

  return (
    <div
      {...rest}
      className={cx("vdc-sidebar", className)}
      data-state={state}
      data-collapsible={collapsed ? collapsible : ""}
      data-variant={variant}
      data-side={side}
    >
      <div className="vdc-sidebar-inner">{children}</div>
    </div>
  );
}

export function SidebarTrigger({
  className,
  onClick,
  ...rest
}: Omit<ComponentProps<"button">, "children">) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      title="Toggle sidebar"
      {...rest}
      className={cx("vdc-sidebar-trigger", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
    >
      <PanelLeft aria-hidden="true" />
    </button>
  );
}

/** A thin edge strip that toggles the sidebar when clicked. */
export function SidebarRail({ className, ...rest }: ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      aria-label="Toggle sidebar"
      tabIndex={-1}
      title="Toggle sidebar"
      {...rest}
      className={cx("vdc-sidebar-rail", className)}
      onClick={toggleSidebar}
    />
  );
}

/** The main area next to the sidebar. */
export function SidebarInset({ className, ...rest }: ComponentProps<"main">) {
  return <main {...rest} className={cx("vdc-sidebar-inset", className)} />;
}

export function SidebarInput({ className, ...rest }: ComponentProps<"input">) {
  return <input {...rest} className={cx("vdc-sidebar-input vdc-sunken", className)} />;
}

export function SidebarHeader({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-header", className)} />;
}

export function SidebarFooter({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-footer", className)} />;
}

export function SidebarSeparator({ className, ...rest }: ComponentProps<"hr">) {
  return <hr {...rest} className={cx("vdc-sidebar-separator", className)} />;
}

export function SidebarContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-content", className)} />;
}

export function SidebarGroup({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-group", className)} />;
}

export function SidebarGroupLabel({
  asChild,
  className,
  ...rest
}: ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return <Comp {...rest} className={cx("vdc-sidebar-group-label", className)} />;
}

export function SidebarGroupAction({
  asChild,
  className,
  ...rest
}: ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp {...rest} className={cx("vdc-sidebar-group-action", className)} />;
}

export function SidebarGroupContent({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-group-content", className)} />;
}

export function SidebarMenu({ className, ...rest }: ComponentProps<"ul">) {
  return <ul {...rest} className={cx("vdc-sidebar-menu", className)} />;
}

export function SidebarMenuItem({ className, ...rest }: ComponentProps<"li">) {
  return <li {...rest} className={cx("vdc-sidebar-menu-item", className)} />;
}

export type SidebarMenuButtonProps = ComponentProps<"button"> & {
  asChild?: boolean;
  /** Marks the current page. */
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
  /** Label shown beside the icon while the sidebar is collapsed to icons. */
  tooltip?: ReactNode;
};

export function SidebarMenuButton({
  asChild,
  isActive = false,
  size = "md",
  tooltip,
  className,
  type,
  ...rest
}: SidebarMenuButtonProps) {
  const { state } = useSidebar();
  const Comp = asChild ? Slot.Root : "button";
  const button = (
    <Comp
      {...rest}
      type={asChild ? type : (type ?? "button")}
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "" : undefined}
      data-size={size}
      className={cx("vdc-sidebar-menu-button", className)}
    />
  );
  if (!tooltip) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      {state === "collapsed" ? <TooltipContent side="right">{tooltip}</TooltipContent> : null}
    </Tooltip>
  );
}

export function SidebarMenuAction({
  asChild,
  className,
  ...rest
}: ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp {...rest} className={cx("vdc-sidebar-menu-action", className)} />;
}

export function SidebarMenuBadge({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx("vdc-sidebar-menu-badge vdc-num", className)} />;
}

/** A placeholder row for a menu that is still loading. */
export function SidebarMenuSkeleton({
  showIcon = false,
  width = "70%",
  className,
  ...rest
}: ComponentProps<"div"> & { showIcon?: boolean; width?: string }) {
  return (
    <div {...rest} className={cx("vdc-sidebar-menu-skeleton", className)}>
      {showIcon ? <span className="vdc-sidebar-skeleton-icon" /> : null}
      <span className="vdc-sidebar-skeleton-text" style={{ width } as CSSProperties} />
    </div>
  );
}

export function SidebarMenuSub({ className, ...rest }: ComponentProps<"ul">) {
  return <ul {...rest} className={cx("vdc-sidebar-menu-sub", className)} />;
}

export function SidebarMenuSubItem({ className, ...rest }: ComponentProps<"li">) {
  return <li {...rest} className={cx("vdc-sidebar-menu-sub-item", className)} />;
}

export function SidebarMenuSubButton({
  asChild,
  isActive = false,
  size = "md",
  className,
  ...rest
}: ComponentProps<"a"> & { asChild?: boolean; isActive?: boolean; size?: "sm" | "md" }) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      {...rest}
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "" : undefined}
      data-size={size}
      className={cx("vdc-sidebar-menu-sub-button", className)}
    />
  );
}
