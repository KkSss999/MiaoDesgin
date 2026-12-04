import { useState, type ReactNode } from "react";
import {
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  columnFilteringFeature,
  columnVisibilityFeature,
  filterFn_includesString,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Bell,
  ChevronRight,
  Columns3,
  Search,
  Settings,
  ShieldCheck,
} from "lucide-react";
import {
  AspectRatio,
  Button,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  Input,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Status,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
  TypographyBlockquote,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyInlineCode,
  TypographyLarge,
  TypographyLead,
  TypographyList,
  TypographyMuted,
  TypographyP,
  TypographySmall,
} from "@vendlinc/vdc";
import type { ChartConfig } from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const group = "Display & Media";

function Wide({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-[44rem]">{children}</div>;
}

/* ── Table ─────────────────────────────────────────────────────────────── */

const invoices = [
  { id: "INV001", status: "Paid", method: "Card", amount: 250 },
  { id: "INV002", status: "Pending", method: "Transfer", amount: 150 },
  { id: "INV003", status: "Paid", method: "Card", amount: 350 },
  { id: "INV004", status: "Failed", method: "Card", amount: 450 },
];

function TableDemo() {
  const total = invoices.reduce((sum, row) => sum + row.amount, 0);
  return (
    <Wide>
      <Table>
        <TableCaption>Recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Method</TableHead>
            <TableHead style={{ textAlign: "end" }}>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((row) => (
            <TableRow key={row.id} data-state={row.id === "INV003" ? "selected" : undefined}>
              <TableCell className="vdc-num">{row.id}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.method}</TableCell>
              <TableCell className="vdc-num" style={{ textAlign: "end" }}>
                ${row.amount}.00
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="vdc-num" style={{ textAlign: "end" }}>
              ${total}.00
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Wide>
  );
}

/* ── Data table (TanStack Table v9) ────────────────────────────────────── */

type Payment = { id: string; email: string; status: "Paid" | "Pending" | "Failed"; amount: number };

const payments: Payment[] = [
  { id: "p1", email: "ada@vendlinc.com", status: "Paid", amount: 316 },
  { id: "p2", email: "grace@vendlinc.com", status: "Pending", amount: 242 },
  { id: "p3", email: "linus@vendlinc.com", status: "Paid", amount: 837 },
  { id: "p4", email: "margaret@vendlinc.com", status: "Failed", amount: 874 },
  { id: "p5", email: "alan@vendlinc.com", status: "Paid", amount: 721 },
  { id: "p6", email: "barbara@vendlinc.com", status: "Pending", amount: 129 },
  { id: "p7", email: "ken@vendlinc.com", status: "Paid", amount: 503 },
  { id: "p8", email: "radia@vendlinc.com", status: "Paid", amount: 98 },
  { id: "p9", email: "donald@vendlinc.com", status: "Failed", amount: 411 },
  { id: "p10", email: "frances@vendlinc.com", status: "Paid", amount: 660 },
  { id: "p11", email: "tim@vendlinc.com", status: "Pending", amount: 305 },
  { id: "p12", email: "shafi@vendlinc.com", status: "Paid", amount: 77 },
];

const features = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
  filterFns: { includesString: filterFn_includesString },
});

const helper = createColumnHelper<typeof features, Payment>();

const paymentColumns = helper.columns([
  helper.accessor("email", { header: "Email", filterFn: "includesString" }),
  helper.accessor("status", { header: "Status" }),
  helper.accessor("amount", {
    header: "Amount",
    cell: (info) => <span className="vdc-num">${info.getValue()}.00</span>,
  }),
]);

const statusKind = { Paid: "done", Pending: "waiting", Failed: "failed" } as const;

function DataTableDemo() {
  const table = useTable({
    features,
    columns: paymentColumns,
    data: payments,
    getRowId: (row) => row.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });
  const pageCount = table.getPageCount();
  const { pageIndex } = table.state.pagination;

  return (
    <div className="vdc-data-table">
      <div className="vdc-data-table-toolbar">
        <Input
          size="sm"
          aria-label="Filter emails"
          placeholder="Filter emails…"
          icon={<Search aria-hidden="true" />}
          value={(table.getColumn("email")?.getFilterValue() as string | undefined) ?? ""}
          onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
        />
        <Popover>
          <PopoverTrigger asChild>
            <Button size="sm" icon={<Columns3 aria-hidden="true" />}>
              Columns
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end">
            <div className="vdc-data-table-columns">
              {table
                .getAllLeafColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <Switch
                    key={column.id}
                    checked={column.getIsVisible()}
                    onChange={(value) => column.toggleVisibility(value)}
                  >
                    {column.id}
                  </Switch>
                ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="vdc-data-table-frame">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const Icon =
                    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"
                      }
                    >
                      <button
                        type="button"
                        className="vdc-table-sort"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <table.FlexRender header={header} />
                        <Icon aria-hidden="true" />
                      </button>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {cell.column.id === "status" ? (
                        <Status kind={statusKind[cell.row.original.status]}>
                          {cell.row.original.status}
                        </Status>
                      ) : (
                        <table.FlexRender cell={cell} />
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} style={{ textAlign: "center" }}>
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="vdc-data-table-pager">
        <span>
          Page {pageIndex + 1} of {Math.max(pageCount, 1)}
        </span>
        <Button
          size="sm"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          Previous
        </Button>
        <Button size="sm" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
          Next
        </Button>
      </div>
    </div>
  );
}

/* ── Chart ─────────────────────────────────────────────────────────────── */

const monthly = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 173, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: { label: "Desktop" },
  mobile: { label: "Mobile" },
} satisfies ChartConfig;

function BarChartDemo() {
  return (
    <Wide>
      <ChartContainer config={chartConfig} aria-label="Visitors per month, bar chart">
        <BarChart data={monthly} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
        </BarChart>
      </ChartContainer>
    </Wide>
  );
}

function LineChartDemo() {
  return (
    <Wide>
      <ChartContainer config={chartConfig} aria-label="Visitors per month, line chart">
        <LineChart data={monthly} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Line dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} />
          <Line dataKey="mobile" stroke="var(--color-mobile)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartContainer>
    </Wide>
  );
}

/* ── Carousel ──────────────────────────────────────────────────────────── */

function Slide({ n }: { n: number }) {
  return (
    <div
      className="vdc-card vdc-solid-2"
      style={{ alignItems: "center", justifyContent: "center", aspectRatio: "1" }}
    >
      <span className="vdc-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 600 }}>
        {n}
      </span>
    </div>
  );
}

function CarouselDemo() {
  return (
    <div style={{ width: "min(20rem, 100%)", marginInline: "2.5rem" }}>
      <Carousel aria-label="Numbered slides">
        <CarouselContent>
          {[1, 2, 3, 4, 5].map((n) => (
            <CarouselItem key={n} aria-label={`${n} of 5`}>
              <Slide n={n} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

function CarouselSizesDemo() {
  return (
    <div style={{ width: "min(28rem, 100%)", marginInline: "2.5rem" }}>
      <Carousel aria-label="Several slides" opts={{ align: "start" }}>
        <CarouselContent>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <CarouselItem key={n} aria-label={`${n} of 6`} style={{ flexBasis: "33.333%" }}>
              <Slide n={n} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

function CarouselVerticalDemo() {
  return (
    <div style={{ width: "10rem", marginBlock: "2.5rem" }}>
      <Carousel aria-label="Vertical slides" orientation="vertical" opts={{ align: "start" }}>
        <div style={{ height: "10rem" }}>
          <CarouselContent style={{ height: "10rem" }}>
            {[1, 2, 3, 4].map((n) => (
              <CarouselItem key={n} aria-label={`${n} of 4`} style={{ flexBasis: "100%" }}>
                <Slide n={n} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}

/* ── Typography ────────────────────────────────────────────────────────── */

function TypographyDemo() {
  return (
    <Wide>
      <div className="flex flex-col gap-4">
        <TypographyH1>Routines that run themselves</TypographyH1>
        <TypographyLead>
          A routine is a task Miao repeats for you, on a schedule or when something happens.
        </TypographyLead>
        <TypographyH2>Getting started</TypographyH2>
        <TypographyP>
          Pick a template, name it, and choose when it runs. You can change any of it later in{" "}
          <TypographyInlineCode>Settings</TypographyInlineCode>.
        </TypographyP>
        <TypographyBlockquote>Small steps, done every day, beat one big push.</TypographyBlockquote>
        <TypographyH3>What you can do</TypographyH3>
        <TypographyList>
          <li>Run on a schedule</li>
          <li>Run when a file changes</li>
          <li>Run by hand</li>
        </TypographyList>
        <TypographyH4>Good to know</TypographyH4>
        <TypographyLarge>Large: 3 routines active</TypographyLarge>
        <TypographySmall>Small: last run 2 minutes ago</TypographySmall>
        <TypographyMuted>Muted: runs are kept for 30 days.</TypographyMuted>
      </div>
    </Wide>
  );
}

function ProseDemo() {
  return (
    <Wide>
      <Typography>
        <h2>Release notes</h2>
        <p>
          Plain elements pick up the type scale inside <code>Typography</code>.
        </p>
        <ul>
          <li>Faster sync</li>
          <li>Clearer errors</li>
        </ul>
        <ol>
          <li>Open the app</li>
          <li>Update</li>
        </ol>
      </Typography>
    </Wide>
  );
}

/* ── Item ──────────────────────────────────────────────────────────────── */

function ItemDemo() {
  return (
    <div className="flex w-full max-w-[32rem] flex-col gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldCheck aria-hidden="true" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Two-factor sign-in</ItemTitle>
          <ItemDescription>Ask for a code when signing in on a new device.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm">Enable</Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm" asChild>
        <a href="#/item">
          <ItemMedia variant="icon">
            <Bell aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Your profile has been verified</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRight aria-hidden="true" width={16} height={16} />
          </ItemActions>
        </a>
      </Item>
    </div>
  );
}

const people = [
  { name: "Ada Lovelace", note: "ada@vendlinc.com" },
  { name: "Grace Hopper", note: "grace@vendlinc.com" },
  { name: "Alan Turing", note: "alan@vendlinc.com" },
];

function ItemGroupDemo() {
  return (
    <div className="w-full max-w-[28rem]">
      <ItemGroup>
        {people.map((person, index) => (
          <div key={person.name}>
            <Item>
              <ItemMedia variant="icon">
                <Settings aria-hidden="true" />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{person.name}</ItemTitle>
                <ItemDescription>{person.note}</ItemDescription>
              </ItemContent>
            </Item>
            {index < people.length - 1 ? <ItemSeparator /> : null}
          </div>
        ))}
      </ItemGroup>
    </div>
  );
}

function ItemHeaderDemo() {
  return (
    <div className="w-full max-w-[28rem]">
      <Item variant="outline">
        <ItemHeader>
          <ItemTitle>Weekly report</ItemTitle>
          <Status kind="done">Sent</Status>
        </ItemHeader>
        <ItemContent>
          <ItemDescription>Summarises last week's routine runs for the team.</ItemDescription>
        </ItemContent>
        <ItemFooter>
          <span className="vdc-num" style={{ color: "var(--ink-3)", fontSize: "var(--text-sm)" }}>
            Mon 09:00
          </span>
        </ItemFooter>
      </Item>
    </div>
  );
}

/* ── Aspect ratio ──────────────────────────────────────────────────────── */

function AspectRatioDemo() {
  const [ratio, setRatio] = useState(16 / 9);
  return (
    <div className="flex w-full max-w-[24rem] flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setRatio(16 / 9)}>
          16:9
        </Button>
        <Button size="sm" onClick={() => setRatio(4 / 3)}>
          4:3
        </Button>
        <Button size="sm" onClick={() => setRatio(1)}>
          1:1
        </Button>
      </div>
      <AspectRatio ratio={ratio}>
        <div
          className="vdc-sunken"
          style={{ display: "grid", placeItems: "center", width: "100%", height: "100%" }}
        >
          <span className="vdc-num">{ratio.toFixed(2)}</span>
        </div>
      </AspectRatio>
    </div>
  );
}

/* ── Docs ──────────────────────────────────────────────────────────────── */

export const displayDocs: Doc[] = [
  {
    id: "table",
    group,
    title: "Table",
    intro:
      "Rows are separated by hairlines, not boxes. The header is a mono label row; a selected row takes the third background step.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: <TableDemo />,
        code: `import {
  Table, TableBody, TableCaption, TableCell, TableFooter,
  TableHead, TableHeader, TableRow,
} from "@vendlinc/vdc";

<Table>
  <TableCaption>Recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow data-state="selected">
      <TableCell>INV003</TableCell>
      <TableCell>Paid</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Total</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
      },
    ],
    props: [
      {
        name: "data-state",
        type: '"selected"',
        note: "On TableRow: marks the row selected.",
      },
      {
        name: "className",
        type: "string",
        note: "On every part. All parts also take the props of their native element.",
      },
    ],
  },
  {
    id: "data-table",
    group,
    title: "Data Table",
    intro:
      "A recipe, not a component: TanStack Table v9 owns sorting, filtering, column visibility and paging, and VDC Table, Button, Input and Switch draw it. Register only the features you use.",
    sections: [
      {
        id: "default",
        title: "Sort, filter, columns and pages",
        note: "Click a column title to sort. Features, columns and data are defined once outside the component so the row models stay stable.",
        demo: (
          <Wide>
            <DataTableDemo />
          </Wide>
        ),
        code: `import {
  columnFilteringFeature, columnVisibilityFeature, createColumnHelper,
  createFilteredRowModel, createPaginatedRowModel, createSortedRowModel,
  filterFn_includesString, rowPaginationFeature, rowSortingFeature,
  sortFn_alphanumeric, sortFn_basic, tableFeatures, useTable,
} from "@tanstack/react-table";

const features = tableFeatures({
  rowSortingFeature, columnFilteringFeature,
  columnVisibilityFeature, rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
  filterFns: { includesString: filterFn_includesString },
});

const helper = createColumnHelper<typeof features, Payment>();
const columns = helper.columns([
  helper.accessor("email", { header: "Email", filterFn: "includesString" }),
  helper.accessor("amount", { header: "Amount" }),
]);

const table = useTable({
  features, columns, data,
  initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
});

// Filter:  table.getColumn("email")?.setFilterValue(text)
// Columns: column.toggleVisibility(value)
// Pages:   table.nextPage(), table.previousPage()
// Render:  table.getRowModel().rows, row.getVisibleCells(), <table.FlexRender cell={cell} />`,
      },
    ],
    props: [
      {
        name: ".vdc-table-sort",
        type: "class",
        note: "Class for a sortable header button. Set `aria-sort` on the TableHead.",
      },
    ],
  },
  {
    id: "chart",
    group,
    title: "Chart",
    intro:
      "A thin layer over Recharts. ChartContainer turns each key of `config` into a CSS variable such as `--color-desktop`, defaulting to `--chart-1..5`: orange, then ink levels, then green. Orange is a graphic fill here, never text.",
    sections: [
      {
        id: "bar",
        title: "Bar chart",
        demo: <BarChartDemo />,
        code: `import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer, ChartLegend, ChartLegendContent,
  ChartTooltip, ChartTooltipContent, type ChartConfig,
} from "@vendlinc/vdc";

const config = {
  desktop: { label: "Desktop" },
  mobile: { label: "Mobile" },
} satisfies ChartConfig;

<ChartContainer config={config} aria-label="Visitors per month">
  <BarChart data={data} accessibilityLayer>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent />} />
    <ChartLegend content={<ChartLegendContent />} />
    <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
    <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
  </BarChart>
</ChartContainer>`,
      },
      {
        id: "line",
        title: "Line chart",
        demo: <LineChartDemo />,
        code: `<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
<Line dataKey="desktop" stroke="var(--color-desktop)" strokeWidth={2} dot={false} />`,
      },
    ],
    props: [
      {
        name: "config",
        type: "ChartConfig",
        note: "ChartContainer. Per series: `label`, `icon`, `color` (a CSS value; defaults to `var(--chart-n)`).",
      },
      {
        name: "hideLabel / hideIndicator",
        type: "boolean",
        fallback: "false",
        note: "ChartTooltipContent. Hides the heading or the color mark.",
      },
      {
        name: "indicator",
        type: '"dot" | "line"',
        fallback: "dot",
        note: "ChartTooltipContent. Shape of the color mark.",
      },
      {
        name: "nameKey",
        type: "string",
        note: "Tooltip and legend. Read the series name from this key of each data row.",
      },
      {
        name: "hideIcon",
        type: "boolean",
        fallback: "false",
        note: "ChartLegendContent. Shows a dot even when the config has an icon.",
      },
    ],
  },
  {
    id: "carousel",
    group,
    title: "Carousel",
    intro:
      "Built on Embla. Arrow keys move between slides while focus is inside, and the buttons disable at the ends. Slide width comes from the `flex-basis` you give each CarouselItem.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: <CarouselDemo />,
        code: `import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@vendlinc/vdc";

<Carousel>
  <CarouselContent>
    <CarouselItem>1</CarouselItem>
    <CarouselItem>2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
      },
      {
        id: "sizes",
        title: "Several slides",
        demo: <CarouselSizesDemo />,
        code: `<Carousel opts={{ align: "start" }}>
  <CarouselContent>
    <CarouselItem style={{ flexBasis: "33.333%" }}>…</CarouselItem>
  </CarouselContent>
</Carousel>`,
      },
      {
        id: "vertical",
        title: "Vertical",
        note: "Give the content a fixed height.",
        demo: <CarouselVerticalDemo />,
        code: `<Carousel orientation="vertical">
  <CarouselContent style={{ height: "10rem" }}>…</CarouselContent>
</Carousel>`,
      },
    ],
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        fallback: "horizontal",
        note: "Scroll axis.",
      },
      { name: "opts", type: "EmblaOptionsType", note: "Embla options such as `loop` or `align`." },
      { name: "plugins", type: "EmblaPluginType[]", note: "Embla plugins." },
      {
        name: "setApi",
        type: "(api: CarouselApi) => void",
        note: "Receives the Embla API when ready.",
      },
    ],
  },
  {
    id: "aspect-ratio",
    group,
    title: "Aspect Ratio",
    intro:
      "Keeps its child at a fixed width-to-height ratio. Images and video inside are cropped to fill it.",
    sections: [
      {
        id: "default",
        title: "Default",
        demo: <AspectRatioDemo />,
        code: `import { AspectRatio } from "@vendlinc/vdc";

<AspectRatio ratio={16 / 9}>
  <img src="…" alt="…" />
</AspectRatio>`,
      },
    ],
    props: [{ name: "ratio", type: "number", fallback: "1", note: "Width divided by height." }],
  },
  {
    id: "typography",
    group,
    title: "Typography",
    intro:
      "The type scale as small components and as `vdc-prose` for plain markup. System font, no serif. Headings are 600 weight with tight tracking.",
    sections: [
      {
        id: "components",
        title: "Components",
        demo: <TypographyDemo />,
        code: `import { TypographyH1, TypographyP, TypographyLead, TypographyMuted } from "@vendlinc/vdc";

<TypographyH1>Title</TypographyH1>
<TypographyLead>Intro</TypographyLead>
<TypographyP>Body</TypographyP>
<TypographyMuted>Note</TypographyMuted>`,
      },
      {
        id: "prose",
        title: "Prose",
        note: "Wrap rendered markdown or CMS output so bare elements are styled.",
        demo: <ProseDemo />,
        code: `<Typography>
  <h2>Release notes</h2>
  <p>Bare elements are styled.</p>
</Typography>`,
      },
    ],
    props: [
      {
        name: "Typography*",
        type: "H1 | H2 | H3 | H4 | P | Blockquote | List | InlineCode | Lead | Large | Small | Muted",
        note: "Each renders the matching element with a `vdc-*` class. Props are those of the element.",
      },
    ],
  },
  {
    id: "item",
    group,
    title: "Item",
    intro:
      "A flexible row for lists: media, title, description and actions. Use Card for a standalone block and Item for entries in a list or settings page.",
    sections: [
      {
        id: "variants",
        title: "Variants",
        note: "Set `asChild` to render a link or button as the item.",
        demo: <ItemDemo />,
        code: `import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@vendlinc/vdc";

<Item variant="outline">
  <ItemMedia variant="icon"><ShieldCheck /></ItemMedia>
  <ItemContent>
    <ItemTitle>Two-factor sign-in</ItemTitle>
    <ItemDescription>Ask for a code on a new device.</ItemDescription>
  </ItemContent>
  <ItemActions><Button size="sm">Enable</Button></ItemActions>
</Item>

<Item variant="muted" size="sm" asChild>
  <a href="/profile">…</a>
</Item>`,
      },
      {
        id: "group",
        title: "Group",
        demo: <ItemGroupDemo />,
        code: `<ItemGroup>
  <Item>…</Item>
  <ItemSeparator />
  <Item>…</Item>
</ItemGroup>`,
      },
      {
        id: "header-footer",
        title: "Header and footer",
        demo: <ItemHeaderDemo />,
        code: `<Item variant="outline">
  <ItemHeader><ItemTitle>Weekly report</ItemTitle></ItemHeader>
  <ItemContent><ItemDescription>…</ItemDescription></ItemContent>
  <ItemFooter>Mon 09:00</ItemFooter>
</Item>`,
      },
    ],
    props: [
      {
        name: "variant",
        type: '"default" | "outline" | "muted"',
        fallback: "default",
        note: "Item. Flat, hairline border, or soft fill.",
      },
      { name: "size", type: '"default" | "sm"', fallback: "default", note: "Item. Padding." },
      {
        name: "asChild",
        type: "boolean",
        fallback: "false",
        note: "Item. Render the child element as the item.",
      },
      {
        name: "variant",
        type: '"default" | "icon" | "image"',
        fallback: "default",
        note: "ItemMedia. Icon tile or cropped image.",
      },
    ],
  },
];
