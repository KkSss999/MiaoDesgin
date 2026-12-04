import { useState, type ReactNode } from "react";
import { Copy, CreditCard, Plus, Settings, Trash2, User } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  IconButton,
  Input,
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vendlinc/vdc";
import type { SheetSide } from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

const group = "Overlays & Dialogs";

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1">
      <span className="vdc-label">{label}</span>
      {children}
    </label>
  );
}

const rootProps = [
  { name: "open", type: "boolean", note: "Controlled open state." },
  { name: "defaultOpen", type: "boolean", fallback: "false", note: "Initial state, uncontrolled." },
  { name: "onOpenChange", type: "(open: boolean) => void", note: "Called when the state changes." },
];

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change how your name shows up for your team.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3">
          <Field label="Name">
            <Input defaultValue="Kai" aria-label="Name" />
          </Field>
          <Field label="Username">
            <Input defaultValue="@kai" aria-label="Username" />
          </Field>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary">Save changes</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Delete routine</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this routine?</AlertDialogTitle>
          <AlertDialogDescription>
            The routine and its run history are removed. This cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function SheetDemo() {
  const [side, setSide] = useState<SheetSide>("right");
  const sides: SheetSide[] = ["top", "right", "bottom", "left"];
  return (
    <Sheet>
      <Row>
        {sides.map((value) => (
          <SheetTrigger key={value} asChild>
            <Button onClick={() => setSide(value)}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </Button>
          </SheetTrigger>
        ))}
      </Row>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Routine settings</SheetTitle>
          <SheetDescription>Choose when this routine runs.</SheetDescription>
        </SheetHeader>
        <Field label="Name">
          <Input defaultValue="Competitor price check" aria-label="Name" />
        </Field>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="primary">Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Move goal</DrawerTitle>
          <DrawerDescription>Set your daily activity goal.</DrawerDescription>
        </DrawerHeader>
        <p className="vdc-num m-0 text-center text-[length:var(--text-2xl)] font-semibold">350</p>
        <DrawerFooter>
          <Button variant="primary">Submit</Button>
          <DrawerClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Dimensions</Button>
      </PopoverTrigger>
      <PopoverContent className="grid w-72 gap-3">
        <span className="vdc-label">Dimensions</span>
        <Field label="Width">
          <Input defaultValue="100%" aria-label="Width" size="sm" />
        </Field>
        <Field label="Height">
          <Input defaultValue="25px" aria-label="Height" size="sm" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}

function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="ghost">@miao</Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-1">
          <strong>Miao</strong>
          <span className="text-ink-2">Runs routines for your store and reports back.</span>
          <span className="vdc-label">Joined December 2026</span>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

function TooltipDemo() {
  return (
    <Row>
      <Tooltip>
        <TooltipTrigger asChild>
          <IconButton label="Add routine" variant="secondary" title="">
            <Plus aria-hidden="true" />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent>Add to routines</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Shown below</TooltipContent>
      </Tooltip>
    </Row>
  );
}

function ContextMenuDemo() {
  const [bookmarks, setBookmarks] = useState(true);
  const [person, setPerson] = useState("kai");
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="grid h-40 w-full max-w-[26rem] place-items-center rounded-[var(--radius-3)] border border-dashed border-line-2 text-ink-2">
          Right-click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>
          Forward <ContextMenuShortcut>⌘]</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Reload <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save page as…</ContextMenuItem>
            <ContextMenuItem>Developer tools</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
          Show bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>People</ContextMenuLabel>
        <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
          <ContextMenuRadioItem value="kai">Kai</ContextMenuRadioItem>
          <ContextMenuRadioItem value="mei">Mei</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function DropdownMenuDemo() {
  const [status, setStatus] = useState(true);
  const [panel, setPanel] = useState("bottom");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User aria-hidden="true" />
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard aria-hidden="true" />
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings aria-hidden="true" />
            Settings
            <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={status} onCheckedChange={setStatus}>
          Status bar
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Panel position</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={panel} onValueChange={setPanel}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 aria-hidden="true" />
          Delete account
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MenubarDemo() {
  const [bookmarks, setBookmarks] = useState(true);
  const [profile, setProfile] = useState("kai");
  return (
    <Menubar aria-label="Application">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            New window <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>New incognito window</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Email link</MenubarItem>
              <MenubarItem>Messages</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <Copy aria-hidden="true" />
            Copy
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
            Always show bookmarks bar
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>Reload</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Profiles</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={profile} onValueChange={setProfile}>
            <MenubarRadioItem value="kai">Kai</MenubarRadioItem>
            <MenubarRadioItem value="mei">Mei</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

const contentProps = [
  { name: "side", type: '"top" | "right" | "bottom" | "left"', note: "Preferred side." },
  { name: "align", type: '"start" | "center" | "end"', note: "Alignment against the trigger." },
  { name: "sideOffset", type: "number", note: "Distance from the trigger in px." },
];

const menuItemProps = [
  {
    name: "variant",
    type: '"default" | "destructive"',
    fallback: "default",
    note: "Item only. Destructive items use the failed colour.",
  },
  {
    name: "inset",
    type: "boolean",
    fallback: "false",
    note: "Item, Label and SubTrigger. Indents to line up with items that have an indicator.",
  },
  { name: "onSelect", type: "(event: Event) => void", note: "Item only. Called when chosen." },
  { name: "disabled", type: "boolean", note: "Item only." },
];

export const overlayDocs: Doc[] = [
  {
    id: "dialog",
    group,
    title: "Dialog",
    intro:
      "A modal window over a low shade backdrop. Always give it a title; add a description when the action needs one.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <DialogDemo />,
        code: `import {
  Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from "@vendlinc/vdc";

<Dialog>
  <DialogTrigger asChild><Button>Edit profile</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Change how your name shows up.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
      <Button variant="primary">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
    ],
    props: [
      ...rootProps,
      {
        name: "showCloseButton",
        type: "boolean",
        fallback: "true",
        note: "DialogContent only. The corner close button.",
      },
    ],
  },
  {
    id: "alert-dialog",
    group,
    title: "Alert Dialog",
    intro:
      "A dialog that interrupts for a decision. It has no close button and ignores outside clicks. Focus starts on Cancel.",
    sections: [
      {
        id: "basic",
        title: "Confirm a destructive action",
        demo: <AlertDialogDemo />,
        code: `import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter,
  AlertDialogCancel, AlertDialogAction,
} from "@vendlinc/vdc";

<AlertDialog>
  <AlertDialogTrigger asChild><Button>Delete routine</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this routine?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
      },
    ],
    props: rootProps,
  },
  {
    id: "sheet",
    group,
    title: "Sheet",
    intro: "A dialog attached to one edge of the window, for settings and secondary tasks.",
    sections: [
      {
        id: "sides",
        title: "Sides",
        demo: <SheetDemo />,
        code: `import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@vendlinc/vdc";

<Sheet>
  <SheetTrigger asChild><Button>Open</Button></SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Routine settings</SheetTitle>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
      },
    ],
    props: [
      ...rootProps,
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        fallback: "right",
        note: "SheetContent only. The edge it attaches to.",
      },
      {
        name: "showCloseButton",
        type: "boolean",
        fallback: "true",
        note: "SheetContent only. The corner close button.",
      },
    ],
  },
  {
    id: "drawer",
    group,
    title: "Drawer",
    intro:
      "A panel you can drag away, built on vaul. Use it on touch screens; on desktop a Sheet is usually calmer.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        note: "Dragging and snapping are vaul's own and carry their own motion until the motion pass.",
        demo: <DrawerDemo />,
        code: `import {
  Drawer, DrawerTrigger, DrawerContent, DrawerHeader,
  DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose,
} from "@vendlinc/vdc";

<Drawer>
  <DrawerTrigger asChild><Button>Open drawer</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Move goal</DrawerTitle>
      <DrawerDescription>Set your daily activity goal.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose asChild><Button variant="ghost">Cancel</Button></DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
      },
    ],
    props: [
      ...rootProps,
      {
        name: "direction",
        type: '"top" | "right" | "bottom" | "left"',
        fallback: "bottom",
        note: "Drawer only. The edge it slides from.",
      },
      { name: "dismissible", type: "boolean", fallback: "true", note: "Drawer only." },
    ],
  },
  {
    id: "popover",
    group,
    title: "Popover",
    intro:
      "A floating surface anchored to a trigger. It is the base for menus, selects and pickers.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <PopoverDemo />,
        code: `import { Popover, PopoverTrigger, PopoverContent } from "@vendlinc/vdc";

<Popover>
  <PopoverTrigger asChild><Button>Dimensions</Button></PopoverTrigger>
  <PopoverContent className="w-72">…</PopoverContent>
</Popover>`,
      },
    ],
    props: [...rootProps, ...contentProps],
  },
  {
    id: "hover-card",
    group,
    title: "Hover Card",
    intro: "A preview that opens when the pointer rests on a link or when it has keyboard focus.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <HoverCardDemo />,
        code: `import { HoverCard, HoverCardTrigger, HoverCardContent } from "@vendlinc/vdc";

<HoverCard>
  <HoverCardTrigger asChild><Button variant="ghost">@miao</Button></HoverCardTrigger>
  <HoverCardContent>Runs routines for your store.</HoverCardContent>
</HoverCard>`,
      },
    ],
    props: [
      {
        name: "openDelay",
        type: "number",
        fallback: "700",
        note: "Root. Milliseconds before open.",
      },
      {
        name: "closeDelay",
        type: "number",
        fallback: "300",
        note: "Root. Milliseconds before close.",
      },
      ...contentProps,
    ],
  },
  {
    id: "tooltip",
    group,
    title: "Tooltip",
    intro:
      "A short hint on hover or focus. Keep it to a few words, and never put the only copy of important information in it.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <TooltipDemo />,
        code: `import { Tooltip, TooltipTrigger, TooltipContent } from "@vendlinc/vdc";

<Tooltip>
  <TooltipTrigger asChild><Button variant="ghost">Hover me</Button></TooltipTrigger>
  <TooltipContent>Add to routines</TooltipContent>
</Tooltip>`,
      },
    ],
    props: [
      {
        name: "delayDuration",
        type: "number",
        fallback: "700",
        note: "TooltipProvider. Milliseconds before open.",
      },
      ...contentProps,
    ],
  },
  {
    id: "context-menu",
    group,
    title: "Context Menu",
    intro: "A menu opened by right-click or long press on an area.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <ContextMenuDemo />,
        code: `import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent,
  ContextMenuItem, ContextMenuShortcut,
} from "@vendlinc/vdc";

<ContextMenu>
  <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Reload <ContextMenuShortcut>⌘R</ContextMenuShortcut></ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
      },
    ],
    props: [...menuItemProps],
  },
  {
    id: "dropdown-menu",
    group,
    title: "Dropdown Menu",
    intro: "A menu opened from a button. Items can carry icons, shortcuts, checks and radios.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <DropdownMenuDemo />,
        code: `import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuLabel, DropdownMenuItem, DropdownMenuSeparator,
} from "@vendlinc/vdc";

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Open menu</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My account</DropdownMenuLabel>
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Delete account</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
    ],
    props: [...contentProps, ...menuItemProps],
  },
  {
    id: "menubar",
    group,
    title: "Menubar",
    intro: "A row of menus for an application window. Arrow keys move between menus.",
    sections: [
      {
        id: "basic",
        title: "Basic",
        demo: <MenubarDemo />,
        code: `import {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem,
} from "@vendlinc/vdc";

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New tab</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
      },
    ],
    props: [...menuItemProps],
  },
];
