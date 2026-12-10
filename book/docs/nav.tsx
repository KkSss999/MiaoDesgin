import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Calendar,
  ChevronRight,
  Home,
  Inbox,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DirectionProvider,
  IconButton,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ScrollArea,
  Segmented,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "miaodesgin";
import type { Doc } from "../pages/types";

const GROUP = "Layout & Navigation";

const frame: CSSProperties = {
  width: "100%",
  height: "22rem",
  overflow: "hidden",
  border: "1px solid var(--line-2)",
  borderRadius: "var(--radius-3)",
};

function Box({ children, width = "24rem" }: { children: ReactNode; width?: string }) {
  return <div style={{ width, maxWidth: "100%" }}>{children}</div>;
}

/* ── Accordion ─────────────────────────────────────────────────────────── */

function AccordionDemo({ type }: { type: "single" | "multiple" }) {
  const items = (
    <>
      <AccordionItem value="one">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Does it carry motion?</AccordionTrigger>
        <AccordionContent>Not yet. Motion is added one component at a time.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="three">
        <AccordionTrigger>Can I disable an item?</AccordionTrigger>
        <AccordionContent>Pass `disabled` to the item or the trigger.</AccordionContent>
      </AccordionItem>
    </>
  );
  return (
    <Box width="26rem">
      {type === "single" ? (
        <Accordion type="single" collapsible defaultValue="one">
          {items}
        </Accordion>
      ) : (
        <Accordion type="multiple" defaultValue={["one", "two"]}>
          {items}
        </Accordion>
      )}
    </Box>
  );
}

/* ── Navigation menu ───────────────────────────────────────────────────── */

function NavigationMenuDemo() {
  const link = (title: string, text: string) => (
    <li key={title}>
      <NavigationMenuLink href="#/navigation-menu">
        <span className="vdc-navmenu-link-title">{title}</span>
        <span className="vdc-navmenu-link-text">{text}</span>
      </NavigationMenuLink>
    </li>
  );
  const list: CSSProperties = {
    display: "grid",
    gap: "var(--space-1)",
    width: "min(22rem, calc(100vw - 4 * var(--space-5)))",
    margin: 0,
    padding: 0,
    listStyle: "none",
  };
  return (
    <div
      style={{
        minHeight: "17rem",
        width: "100%",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
      }}
    >
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul style={list}>
                {link("Introduction", "What VDC is and how it looks.")}
                {link("Installation", "Add the package and its styles.")}
                {link("Tokens", "Colors, type, space and depth.")}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul style={list}>
                {link("Button", "One solid ink primary per view.")}
                {link("Tabs", "Switch between related panels.")}
                {link("Sidebar", "A collapsible app sidebar.")}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu">Docs</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

/* ── Sidebar ───────────────────────────────────────────────────────────── */

type SidebarVariant = "sidebar" | "floating" | "inset";
type SidebarCollapse = "offcanvas" | "icon" | "none";

const pages = [
  { title: "Home", icon: Home },
  { title: "Inbox", icon: Inbox, badge: "12" },
  { title: "Calendar", icon: Calendar },
  { title: "Search", icon: Search },
  { title: "Settings", icon: Settings },
];

function SidebarDemo({
  variant = "sidebar",
  collapsible = "offcanvas",
}: {
  variant?: SidebarVariant;
  collapsible?: SidebarCollapse;
}) {
  const [active, setActive] = useState("Home");
  return (
    <div style={frame}>
      <SidebarProvider>
        <Sidebar variant={variant} collapsible={collapsible}>
          <SidebarHeader>
            <SidebarInput placeholder="Search" aria-label="Search" />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupAction aria-label="Add page">
                <Plus aria-hidden="true" />
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  {pages.map(({ title, icon: Icon, badge }) => (
                    <SidebarMenuItem key={title}>
                      <SidebarMenuButton
                        isActive={active === title}
                        tooltip={title}
                        onClick={() => setActive(title)}
                      >
                        <Icon aria-hidden="true" />
                        <span>{title}</span>
                      </SidebarMenuButton>
                      {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Account">
                  <Settings aria-hidden="true" />
                  <span>Account</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-2)",
              padding: "var(--space-2)",
              borderBottom: "1px solid var(--line-1)",
            }}
          >
            <SidebarTrigger />
            <Separator orientation="vertical" style={{ height: "1rem", minHeight: 0 }} />
            <span style={{ color: "var(--ink-2)", fontSize: "var(--text-sm)" }}>{active}</span>
          </header>
          <div style={{ padding: "var(--space-4)", color: "var(--ink-2)" }}>
            Press Ctrl or Cmd + B, or use the trigger, to toggle the sidebar.
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

function SidebarVariantDemo() {
  const [variant, setVariant] = useState<SidebarVariant>("floating");
  return (
    <div style={{ display: "grid", gap: "var(--space-3)", width: "100%" }}>
      <Segmented
        label="Variant"
        size="sm"
        value={variant}
        onChange={setVariant}
        options={[
          { value: "sidebar", label: "sidebar" },
          { value: "floating", label: "floating" },
          { value: "inset", label: "inset" },
        ]}
      />
      <SidebarDemo key={variant} variant={variant} collapsible="icon" />
    </div>
  );
}

function SidebarNestedDemo() {
  return (
    <div style={frame}>
      <SidebarProvider>
        <Sidebar collapsible="none">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Projects</SidebarGroupLabel>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>
                    <Home aria-hidden="true" />
                    <span>Overview</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label="More">
                    <MoreHorizontal aria-hidden="true" />
                  </SidebarMenuAction>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#/sidebar" isActive>
                        Activity
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#/sidebar">Members</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSkeleton showIcon width="60%" />
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSkeleton showIcon width="80%" />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
            <SidebarSeparator />
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div style={{ padding: "var(--space-4)", color: "var(--ink-2)" }}>
            Sub menus, row actions and loading rows.
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

/* ── Scroll area, resizable, collapsible, pagination ───────────────────── */

const tags = Array.from({ length: 24 }, (_, index) => `release-${24 - index}.0`);

function ScrollAreaDemo() {
  return (
    <ScrollArea style={{ height: "14rem", width: "14rem", borderRadius: "var(--radius-3)" }}>
      <div style={{ padding: "var(--space-3)" }}>
        <div className="vdc-label" style={{ marginBottom: "var(--space-2)" }}>
          Tags
        </div>
        {tags.map((tag) => (
          <div key={tag}>
            <div style={{ fontSize: "var(--text-sm)", padding: "var(--space-2) 0" }}>{tag}</div>
            <Separator />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea orientation="horizontal" style={{ width: "24rem", maxWidth: "100%" }}>
      <div
        style={{
          display: "flex",
          gap: "var(--space-3)",
          padding: "var(--space-2) 0 var(--space-4)",
        }}
      >
        {Array.from({ length: 10 }, (_, index) => (
          <div
            key={index}
            className="vdc-solid-2"
            style={{
              display: "grid",
              placeItems: "center",
              width: "8rem",
              height: "6rem",
              flex: "none",
              borderRadius: "var(--radius-3)",
            }}
          >
            <span className="vdc-num">{index + 1}</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}

function Pane({ children }: { children: ReactNode }) {
  return (
    <div
      style={{ display: "grid", placeItems: "center", height: "100%", padding: "var(--space-3)" }}
    >
      <span style={{ fontWeight: 500 }}>{children}</span>
    </div>
  );
}

function ResizableDemo({ vertical }: { vertical?: boolean }) {
  return (
    <div style={{ ...frame, height: vertical ? "16rem" : "10rem", maxWidth: "36rem" }}>
      <ResizablePanelGroup orientation={vertical ? "vertical" : "horizontal"}>
        <ResizablePanel defaultSize="30%" minSize="15%">
          <Pane>One</Pane>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="70%" minSize="20%">
          {vertical ? (
            <Pane>Two</Pane>
          ) : (
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="40%">
                <Pane>Two</Pane>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize="60%">
                <Pane>Three</Pane>
              </ResizablePanel>
            </ResizablePanelGroup>
          )}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  const item: CSSProperties = {
    padding: "var(--space-2) var(--space-3)",
    borderRadius: "var(--radius-2)",
    fontSize: "var(--text-sm)",
  };
  return (
    <Collapsible open={open} onOpenChange={setOpen} style={{ width: "20rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontWeight: 500, paddingInline: "var(--space-2)" }}>
          3 repositories starred
        </span>
        <CollapsibleTrigger asChild>
          <IconButton label={open ? "Collapse" : "Expand"} size="sm">
            <ChevronRight
              aria-hidden="true"
              style={{ transform: open ? "rotate(90deg)" : undefined }}
            />
          </IconButton>
        </CollapsibleTrigger>
      </div>
      <div className="vdc-solid-1" style={{ ...item, marginTop: "var(--space-2)" }}>
        miaodesgin
      </div>
      <CollapsibleContent
        style={{ display: "grid", gap: "var(--space-2)", marginTop: "var(--space-2)" }}
      >
        <div className="vdc-solid-1" style={item}>
          @vendlinc/tokens
        </div>
        <div className="vdc-solid-1" style={item}>
          @vendlinc/book
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const go = (next: number) => (event: { preventDefault: () => void }) => {
    event.preventDefault();
    setPage(Math.min(10, Math.max(1, next)));
  };
  const link = (n: number) => (
    <PaginationItem key={n}>
      <PaginationLink href="#/pagination" isActive={page === n} onClick={go(n)}>
        {n}
      </PaginationLink>
    </PaginationItem>
  );
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#/pagination"
            aria-disabled={page === 1}
            onClick={go(page - 1)}
          />
        </PaginationItem>
        {[1, 2, 3].map(link)}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        {link(10)}
        <PaginationItem>
          <PaginationNext href="#/pagination" aria-disabled={page === 10} onClick={go(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function DirectionDemo() {
  const [dir, setDir] = useState<"ltr" | "rtl">("rtl");
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", justifyItems: "center" }}>
      <Segmented
        label="Direction"
        size="sm"
        value={dir}
        onChange={setDir}
        options={[
          { value: "ltr", label: "ltr" },
          { value: "rtl", label: "rtl" },
        ]}
      />
      <DirectionProvider dir={dir}>
        <div dir={dir} style={{ width: "24rem", maxWidth: "100%" }}>
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">Arrow keys move in the reading direction.</TabsContent>
            <TabsContent value="password">Change your password here.</TabsContent>
          </Tabs>
          <div style={{ marginTop: "var(--space-4)" }}>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#/direction">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Direction</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
      </DirectionProvider>
    </div>
  );
}

export const navDocs: Doc[] = [
  {
    id: "accordion",
    group: GROUP,
    title: "Accordion",
    intro:
      "Stacked headings that each reveal a panel. Built on Radix Accordion, so arrow keys, Home and End move between triggers.",
    sections: [
      {
        id: "single",
        title: "Single",
        note: "One item open at a time. With `collapsible` the open item can close again.",
        demo: <AccordionDemo type="single" />,
        code: `<Accordion type="single" collapsible defaultValue="one">
  <AccordionItem value="one">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes.</AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
      {
        id: "multiple",
        title: "Multiple",
        demo: <AccordionDemo type="multiple" />,
        code: `<Accordion type="multiple" defaultValue={["one", "two"]}>…</Accordion>`,
      },
    ],
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        note: "Required. Whether one or several items stay open.",
      },
      {
        name: "collapsible",
        type: "boolean",
        fallback: "false",
        note: "Single only: lets the open item close.",
      },
      {
        name: "value / defaultValue",
        type: "string | string[]",
        note: "Controlled and initial open items.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        note: "Called when the open items change.",
      },
      {
        name: "disabled",
        type: "boolean",
        fallback: "false",
        note: "On Accordion, AccordionItem or AccordionTrigger.",
      },
      { name: "AccordionItem value", type: "string", note: "Required. Identifies the item." },
    ],
  },
  {
    id: "breadcrumb",
    group: GROUP,
    title: "Breadcrumb",
    intro:
      "Shows where the page sits in a hierarchy. The last item is the current page and is not a link.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: (
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#/breadcrumb">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#/breadcrumb">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ),
        code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
      {
        id: "collapsed",
        title: "Collapsed",
        note: "Use BreadcrumbEllipsis for hidden middle levels. Put it inside a menu trigger to make it interactive.",
        demo: (
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#/breadcrumb">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#/breadcrumb">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ),
        code: `<BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>`,
      },
    ],
    props: [
      {
        name: "Breadcrumb aria-label",
        type: "string",
        fallback: "Breadcrumb",
        note: "Names the navigation landmark.",
      },
      {
        name: "BreadcrumbLink asChild",
        type: "boolean",
        fallback: "false",
        note: "Render your router link instead of an <a>.",
      },
      {
        name: "BreadcrumbSeparator children",
        type: "ReactNode",
        fallback: "chevron",
        note: "Replace the default chevron.",
      },
    ],
  },
  {
    id: "navigation-menu",
    group: GROUP,
    title: "Navigation Menu",
    intro:
      "A bar of links with fly-out panels, from Radix Navigation Menu. Panels share one viewport under the bar.",
    sections: [
      {
        id: "basic",
        title: "With viewport",
        demo: <NavigationMenuDemo />,
        code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Components</NavigationMenuTrigger>
      <NavigationMenuContent>…</NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
      },
    ],
    props: [
      {
        name: "viewport",
        type: "boolean",
        fallback: "true",
        note: "Render a shared viewport for the panels.",
      },
      { name: "value / defaultValue", type: "string", note: "Controlled and initial open item." },
      {
        name: "delayDuration",
        type: "number",
        fallback: "200",
        note: "Hover delay in ms before a panel opens.",
      },
      { name: "NavigationMenuLink active", type: "boolean", note: "Marks the current page." },
    ],
  },
  {
    id: "sidebar",
    group: GROUP,
    title: "Sidebar",
    intro:
      "A collapsible app sidebar. SidebarProvider holds the open state and fills its parent, so give the parent a height. Ctrl or Cmd + B toggles it. The small-screen sheet is not part of this version.",
    sections: [
      {
        id: "basic",
        title: "Sidebar",
        note: "Collapses off canvas. The selected row sits on --bg-3.",
        demo: <SidebarDemo />,
        code: `<SidebarProvider>
  <Sidebar>
    <SidebarHeader />
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive tooltip="Home">
                <Home /><span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter />
    <SidebarRail />
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
      },
      {
        id: "icon",
        title: "Collapse to icons and variants",
        note: 'With `collapsible="icon"` the sidebar shrinks to a strip and menu buttons show their `tooltip`. Wrap each label in a <span> so it can be clipped.',
        demo: <SidebarVariantDemo />,
        code: `<Sidebar variant="floating" collapsible="icon">…</Sidebar>
<Sidebar variant="inset">…</Sidebar>`,
      },
      {
        id: "parts",
        title: "Sub menus, actions and loading",
        demo: <SidebarNestedDemo />,
        code: `<SidebarMenuItem>
  <SidebarMenuButton>…</SidebarMenuButton>
  <SidebarMenuAction aria-label="More"><MoreHorizontal /></SidebarMenuAction>
  <SidebarMenuSub>
    <SidebarMenuSubItem>
      <SidebarMenuSubButton href="/activity" isActive>Activity</SidebarMenuSubButton>
    </SidebarMenuSubItem>
  </SidebarMenuSub>
</SidebarMenuItem>
<SidebarMenuSkeleton showIcon />`,
      },
    ],
    props: [
      {
        name: "SidebarProvider open / defaultOpen",
        type: "boolean",
        fallback: "true",
        note: "Controlled and initial state.",
      },
      {
        name: "SidebarProvider onOpenChange",
        type: "(open) => void",
        note: "Called when the state changes.",
      },
      {
        name: "Sidebar side",
        type: '"left" | "right"',
        fallback: "left",
        note: "Which edge it sits on.",
      },
      {
        name: "Sidebar variant",
        type: '"sidebar" | "floating" | "inset"',
        fallback: "sidebar",
        note: "Flush, raised card, or paired with SidebarInset.",
      },
      {
        name: "Sidebar collapsible",
        type: '"offcanvas" | "icon" | "none"',
        fallback: "offcanvas",
        note: "How it collapses.",
      },
      {
        name: "SidebarMenuButton isActive",
        type: "boolean",
        fallback: "false",
        note: "Marks the current page.",
      },
      {
        name: "SidebarMenuButton size",
        type: '"sm" | "md" | "lg"',
        fallback: "md",
        note: "Row height.",
      },
      {
        name: "SidebarMenuButton tooltip",
        type: "ReactNode",
        note: "Shown beside the icon while collapsed to icons.",
      },
      {
        name: "SidebarMenuButton asChild",
        type: "boolean",
        fallback: "false",
        note: "Render your link instead of a button.",
      },
      {
        name: "useSidebar()",
        type: "{ state, open, setOpen, toggleSidebar }",
        note: "Read and control the sidebar from any child.",
      },
    ],
  },
  {
    id: "tabs",
    group: GROUP,
    title: "Tabs",
    intro:
      "Layered panels shown one at a time. The default look matches the Segmented control; the line variant is a flat row with an underline.",
    sections: [
      {
        id: "segmented",
        title: "Segmented",
        demo: (
          <Box>
            <Tabs defaultValue="account">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="billing" disabled>
                  Billing
                </TabsTrigger>
              </TabsList>
              <TabsContent value="account">Make changes to your account here.</TabsContent>
              <TabsContent value="password">Change your password here.</TabsContent>
            </Tabs>
          </Box>
        ),
        code: `<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="password">…</TabsContent>
</Tabs>`,
      },
      {
        id: "line",
        title: "Line",
        demo: (
          <Box width="28rem">
            <Tabs defaultValue="overview">
              <TabsList variant="line">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">A summary of the week.</TabsContent>
              <TabsContent value="analytics">Charts and trends.</TabsContent>
              <TabsContent value="reports">Exports and schedules.</TabsContent>
            </Tabs>
          </Box>
        ),
        code: `<TabsList variant="line">…</TabsList>`,
      },
    ],
    props: [
      { name: "value / defaultValue", type: "string", note: "Controlled and initial tab." },
      { name: "onValueChange", type: "(value) => void", note: "Called when the tab changes." },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        fallback: "horizontal",
        note: "Layout and arrow-key axis.",
      },
      {
        name: "TabsList variant",
        type: '"segmented" | "line"',
        fallback: "segmented",
        note: "Visual style.",
      },
    ],
  },
  {
    id: "separator",
    group: GROUP,
    title: "Separator",
    intro: "A hairline that divides content. Decorative by default, so screen readers skip it.",
    sections: [
      {
        id: "basic",
        title: "Horizontal and vertical",
        demo: (
          <Box width="20rem">
            <div style={{ fontWeight: 600 }}>VDC</div>
            <div style={{ color: "var(--ink-2)", fontSize: "var(--text-sm)" }}>
              The Vendlinc design components.
            </div>
            <div style={{ margin: "var(--space-3) 0" }}>
              <Separator />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                height: "1.5rem",
              }}
            >
              <span>Tokens</span>
              <Separator orientation="vertical" />
              <span>Components</span>
              <Separator orientation="vertical" />
              <span>Book</span>
            </div>
          </Box>
        ),
        code: `<Separator />
<Separator orientation="vertical" />`,
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        fallback: "horizontal",
        note: "Direction of the line.",
      },
      {
        name: "decorative",
        type: "boolean",
        fallback: "true",
        note: "Set false to expose it as a separator role.",
      },
    ],
  },
  {
    id: "scroll-area",
    group: GROUP,
    title: "Scroll Area",
    intro: "Scrolls content with a slim, themed scrollbar. Give it a size; the viewport fills it.",
    sections: [
      {
        id: "vertical",
        title: "Vertical",
        demo: (
          <div className="vdc-sunken" style={{ borderRadius: "var(--radius-3)" }}>
            <ScrollAreaDemo />
          </div>
        ),
        code: `<ScrollArea style={{ height: "14rem", width: "14rem" }}>…</ScrollArea>`,
      },
      {
        id: "horizontal",
        title: "Horizontal",
        demo: <ScrollAreaHorizontalDemo />,
        code: `<ScrollArea orientation="horizontal">…</ScrollArea>`,
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "both"',
        fallback: "vertical",
        note: "Which scrollbars to offer.",
      },
      {
        name: "type",
        type: '"auto" | "always" | "scroll" | "hover"',
        fallback: "hover",
        note: "When the scrollbar is visible.",
      },
    ],
  },
  {
    id: "resizable",
    group: GROUP,
    title: "Resizable",
    intro:
      'Panels that the user resizes by dragging a handle or with the arrow keys. Built on react-resizable-panels v4: sizes are numbers (percent) or strings such as "30%" or "12rem".',
    sections: [
      {
        id: "horizontal",
        title: "Horizontal with a nested group",
        demo: <ResizableDemo />,
        code: `<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="30%" minSize="15%">One</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize="70%">
    <ResizablePanelGroup orientation="vertical">…</ResizablePanelGroup>
  </ResizablePanel>
</ResizablePanelGroup>`,
      },
      {
        id: "vertical",
        title: "Vertical",
        demo: <ResizableDemo vertical />,
        code: `<ResizablePanelGroup orientation="vertical">…</ResizablePanelGroup>`,
      },
    ],
    props: [
      {
        name: "ResizablePanelGroup orientation",
        type: '"horizontal" | "vertical"',
        fallback: "horizontal",
        note: "Direction the panels sit in.",
      },
      {
        name: "ResizablePanel defaultSize / minSize / maxSize",
        type: "number | string",
        note: "Percent as a number, or a string with a unit.",
      },
      {
        name: "ResizablePanel collapsible",
        type: "boolean",
        fallback: "false",
        note: "Lets the panel collapse when dragged small.",
      },
      {
        name: "ResizableHandle withHandle",
        type: "boolean",
        fallback: "false",
        note: "Show a grip on the handle.",
      },
    ],
  },
  {
    id: "collapsible",
    group: "Misc",
    title: "Collapsible",
    intro: "An area that expands and collapses from a trigger.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <CollapsibleDemo />,
        code: `<Collapsible open={open} onOpenChange={setOpen}>
  <CollapsibleTrigger asChild><IconButton label="Expand">…</IconButton></CollapsibleTrigger>
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>`,
      },
    ],
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        fallback: "false",
        note: "Controlled and initial state.",
      },
      { name: "onOpenChange", type: "(open) => void", note: "Called when the state changes." },
      { name: "disabled", type: "boolean", fallback: "false", note: "Blocks the trigger." },
    ],
  },
  {
    id: "pagination",
    group: "Misc",
    title: "Pagination",
    intro:
      "Page links with previous and next. The current page is a raised key; mark it with isActive.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <PaginationDemo />,
        code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
    <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
      },
      {
        id: "plain",
        title: "Buttons as links",
        demo: (
          <Button variant="ghost" size="sm" disabled>
            Use `aria-disabled` on a link to dim it
          </Button>
        ),
      },
    ],
    props: [
      {
        name: "PaginationLink isActive",
        type: "boolean",
        fallback: "false",
        note: "Marks the current page with aria-current.",
      },
      {
        name: "aria-disabled",
        type: "boolean",
        note: "On any pagination link, dims it and blocks pointer input.",
      },
    ],
  },
  {
    id: "direction",
    group: "Misc",
    title: "Direction",
    intro:
      "DirectionProvider sets the reading direction for Radix parts, so arrow keys and placement follow RTL. Also set `dir` on the container so layout and VDC's logical properties flip.",
    sections: [
      {
        id: "basic",
        title: "RTL",
        demo: <DirectionDemo />,
        code: `import { DirectionProvider } from "miaodesgin";

<DirectionProvider dir="rtl">
  <div dir="rtl">…</div>
</DirectionProvider>`,
      },
    ],
    props: [
      { name: "dir", type: '"ltr" | "rtl"', note: "Required. The reading direction." },
      {
        name: "useDirection()",
        type: "(local?) => Direction",
        note: "Read the direction in a custom component.",
      },
    ],
  },
];
