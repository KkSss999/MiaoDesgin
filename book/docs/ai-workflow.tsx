import type { ReactNode } from "react";
import { MoreHorizontal, Play, Plus, Trash2 } from "lucide-react";
import type { Edge as FlowEdge, Node as FlowNode, NodeProps as FlowNodeProps } from "@xyflow/react";
import { Position } from "@xyflow/react";
import {
  Button,
  Canvas,
  Connection,
  Controls,
  Edge,
  IconButton,
  Node,
  NodeAction,
  NodeContent,
  NodeDescription,
  NodeFooter,
  NodeHeader,
  NodeTitle,
  Panel,
  Toolbar,
} from "@vendlinc/vdc";
import type { Doc } from "../pages/types";

function Stage({ children, height = "22rem" }: { children: ReactNode; height?: string }) {
  return <div style={{ height, width: "100%" }}>{children}</div>;
}

type StepData = { title: string; description: string; body: string; footer?: string };
type StepNode = FlowNode<StepData, "step" | "review">;

function StepView({ data }: FlowNodeProps<StepNode>) {
  return (
    <Node handles={{ target: true, source: true }}>
      <NodeHeader>
        <NodeTitle>{data.title}</NodeTitle>
        <NodeDescription>{data.description}</NodeDescription>
        <NodeAction>
          <IconButton label="More" variant="ghost" size="sm">
            <MoreHorizontal aria-hidden="true" />
          </IconButton>
        </NodeAction>
      </NodeHeader>
      <NodeContent>{data.body}</NodeContent>
      {data.footer ? <NodeFooter>{data.footer}</NodeFooter> : null}
    </Node>
  );
}

function ReviewView({ data }: FlowNodeProps<StepNode>) {
  return (
    <>
      <Toolbar>
        <Button size="sm" variant="ghost" icon={<Play aria-hidden="true" />}>
          Run
        </Button>
        <IconButton label="Delete step" variant="ghost" size="sm">
          <Trash2 aria-hidden="true" />
        </IconButton>
      </Toolbar>
      <StepView {...({ data } as FlowNodeProps<StepNode>)} />
    </>
  );
}

const nodeTypes = { step: StepView, review: ReviewView };
const edgeTypes = { animated: Edge.Animated, temporary: Edge.Temporary };

function step(
  id: string,
  x: number,
  y: number,
  data: StepData,
  extra: Partial<StepNode> = {},
): StepNode {
  return {
    id,
    type: "step",
    position: { x, y },
    data,
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    ...extra,
  };
}

const twoNodes: StepNode[] = [
  step("a", 0, 40, {
    title: "Receive ticket",
    description: "Webhook trigger",
    body: "A new support ticket arrives from the help desk.",
  }),
  step("b", 400, 40, {
    title: "Classify",
    description: "Model call",
    body: "Label the ticket as billing, bug or question.",
    footer: "Avg 1.2 s",
  }),
];

const twoEdges: FlowEdge[] = [{ id: "a-b", source: "a", target: "b", type: "animated" }];

const workflowNodes: StepNode[] = [
  step("trigger", 0, 120, {
    title: "Receive ticket",
    description: "Webhook trigger",
    body: "A new support ticket arrives from the help desk.",
  }),
  step("classify", 400, 0, {
    title: "Classify",
    description: "Model call",
    body: "Label the ticket as billing, bug or question.",
    footer: "Avg 1.2 s",
  }),
  step("lookup", 400, 260, {
    title: "Look up customer",
    description: "CRM query",
    body: "Fetch the plan and the last five orders.",
    footer: "Avg 0.4 s",
  }),
  step(
    "draft",
    800,
    120,
    {
      title: "Draft reply",
      description: "Model call",
      body: "Write a reply using the label and the customer record.",
      footer: "Avg 3.8 s",
    },
    { type: "review", selected: true },
  ),
  step("send", 1200, 120, {
    title: "Send for approval",
    description: "Human in the loop",
    body: "A teammate reviews the draft before it goes out.",
  }),
];

const workflowEdges: FlowEdge[] = [
  { id: "t-c", source: "trigger", target: "classify", type: "animated" },
  { id: "t-l", source: "trigger", target: "lookup", type: "animated" },
  { id: "c-d", source: "classify", target: "draft", type: "animated" },
  { id: "l-d", source: "lookup", target: "draft", type: "animated" },
  { id: "d-s", source: "draft", target: "send", type: "temporary" },
];

function FlowDemo({
  nodes = twoNodes,
  edges = twoEdges,
  children,
  height,
}: {
  nodes?: StepNode[];
  edges?: FlowEdge[];
  children?: ReactNode;
  height?: string;
}) {
  return (
    <Stage height={height}>
      <Canvas
        defaultNodes={nodes}
        defaultEdges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        connectionLineComponent={Connection}
        fitViewOptions={{ padding: 0.2 }}
      >
        {children}
      </Canvas>
    </Stage>
  );
}

function ConnectionPreview() {
  return (
    <svg width="320" height="120" role="img" aria-label="A connection line ending in a dot">
      <Connection fromX={24} fromY={90} toX={296} toY={30} />
    </svg>
  );
}

const flowProps = [
  {
    name: "...props",
    type: "ReactFlowProps",
    note: "Any React Flow prop: nodes, edges, defaultNodes, nodeTypes, edgeTypes, onNodesChange, and so on.",
  },
];

export const aiWorkflowDocs: Doc[] = [
  {
    id: "ai-canvas",
    group: "AI Elements: Workflow",
    title: "Canvas",
    intro:
      "A React Flow canvas with defaults for AI workflows: scrolling pans, dragging selects, double-click does not zoom, and Backspace or Delete removes the selection. The parent needs an explicit height.",
    sections: [
      {
        id: "basic",
        title: "Two nodes",
        stage: "inset",
        demo: <FlowDemo />,
        code: `import { Canvas, Edge, Node, NodeHeader, NodeTitle } from "@vendlinc/vdc";

const nodeTypes = { step: StepNode };
const edgeTypes = { animated: Edge.Animated };

<div style={{ height: "22rem" }}>
  <Canvas defaultNodes={nodes} defaultEdges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} />
</div>`,
      },
    ],
    props: [
      {
        name: "children",
        type: "ReactNode",
        note: "Controls, Panel, MiniMap and other React Flow children, drawn above the dotted background.",
      },
      ...flowProps.map((row) => ({ ...row })),
    ],
  },
  {
    id: "ai-connection",
    group: "AI Elements: Workflow",
    title: "Connection",
    intro:
      "The line drawn while you drag a new edge: a bezier curve that ends in a dot. Pass it to Canvas as connectionLineComponent.",
    sections: [
      {
        id: "line",
        title: "Connection line",
        note: "Drag from the handle on the right of a node to see it live in the Canvas demo.",
        demo: <ConnectionPreview />,
        code: `<Canvas connectionLineComponent={Connection} />`,
      },
      {
        id: "live",
        title: "In a canvas",
        stage: "inset",
        demo: <FlowDemo height="16rem" />,
        code: `<Canvas defaultNodes={nodes} connectionLineComponent={Connection} />`,
      },
    ],
    props: [
      { name: "fromX", type: "number", note: "X coordinate where the line starts." },
      { name: "fromY", type: "number", note: "Y coordinate where the line starts." },
      { name: "toX", type: "number", note: "X coordinate of the dot at the pointer." },
      { name: "toY", type: "number", note: "Y coordinate of the dot at the pointer." },
    ],
  },
  {
    id: "ai-controls",
    group: "AI Elements: Workflow",
    title: "Controls",
    intro:
      "Zoom in, zoom out and fit view for a canvas, built on VDC icon buttons. Zoom buttons disable at the zoom limits.",
    sections: [
      {
        id: "default",
        title: "Default",
        stage: "inset",
        demo: (
          <FlowDemo height="16rem">
            <Controls />
          </FlowDemo>
        ),
        code: `<Canvas defaultNodes={nodes} defaultEdges={edges}>
  <Controls />
</Canvas>`,
      },
      {
        id: "fit-only",
        title: "Fit view only",
        stage: "inset",
        demo: (
          <FlowDemo height="16rem">
            <Controls showZoom={false} position="top-right" />
          </FlowDemo>
        ),
        code: `<Controls showZoom={false} position="top-right" />`,
      },
    ],
    props: [
      { name: "showZoom", type: "boolean", fallback: "true", note: "Show the zoom buttons." },
      { name: "showFitView", type: "boolean", fallback: "true", note: "Show the fit view button." },
      {
        name: "fitViewOptions",
        type: "FitViewOptions",
        note: "Options passed to fitView when the button is pressed.",
      },
      {
        name: "position",
        type: "PanelPosition",
        fallback: '"bottom-left"',
        note: "Where the controls sit on the canvas.",
      },
      { name: "children", type: "ReactNode", note: "Extra buttons after the built-in ones." },
    ],
  },
  {
    id: "ai-edge",
    group: "AI Elements: Workflow",
    title: "Edge",
    intro:
      "Two edge types. Edge.Animated is a solid line with a dot that marks an active link; Edge.Temporary is dashed for a link that is not confirmed. Both are static for now.",
    sections: [
      {
        id: "types",
        title: "Animated and temporary",
        stage: "inset",
        demo: (
          <FlowDemo
            height="18rem"
            nodes={[
              twoNodes[0]!,
              twoNodes[1]!,
              step("c", 800, 40, {
                title: "Send reply",
                description: "Email",
                body: "Send the approved reply to the customer.",
              }),
            ]}
            edges={[
              { id: "a-b", source: "a", target: "b", type: "animated" },
              { id: "b-c", source: "b", target: "c", type: "temporary" },
            ]}
          />
        ),
        code: `import { Edge } from "@vendlinc/vdc";

const edgeTypes = { animated: Edge.Animated, temporary: Edge.Temporary };

const edges = [
  { id: "a-b", source: "a", target: "b", type: "animated" },
  { id: "b-c", source: "b", target: "c", type: "temporary" },
];`,
      },
    ],
    props: [
      {
        name: "sourceX / sourceY",
        type: "number",
        note: "Position of the source handle. Supplied by React Flow.",
      },
      {
        name: "targetX / targetY",
        type: "number",
        note: "Position of the target handle. Supplied by React Flow.",
      },
      {
        name: "sourcePosition / targetPosition",
        type: "Position",
        note: "Side of each node the edge leaves or enters.",
      },
      { name: "markerEnd", type: "string", note: "SVG marker id for the end of the edge." },
      { name: "style", type: "CSSProperties", note: "Extra style for the edge path." },
    ],
  },
  {
    id: "ai-node",
    group: "AI Elements: Workflow",
    title: "Node",
    intro:
      "A workflow step on a VDC card, with a tinted header and footer. Render it inside a React Flow custom node. The target handle sits on the left and the source on the right.",
    sections: [
      {
        id: "parts",
        title: "Header, content and footer",
        stage: "inset",
        demo: <FlowDemo height="16rem" nodes={[twoNodes[1]!]} edges={[]} />,
        code: `<Node handles={{ target: true, source: true }}>
  <NodeHeader>
    <NodeTitle>Classify</NodeTitle>
    <NodeDescription>Model call</NodeDescription>
    <NodeAction>
      <IconButton label="More" variant="ghost" size="sm"><MoreHorizontal /></IconButton>
    </NodeAction>
  </NodeHeader>
  <NodeContent>Label the ticket as billing, bug or question.</NodeContent>
  <NodeFooter>Avg 1.2 s</NodeFooter>
</Node>`,
      },
    ],
    props: [
      {
        name: "handles",
        type: "{ target: boolean; source: boolean }",
        note: "Which connection handles to render. Required.",
      },
      {
        name: "level / glass",
        type: "CardLevel / boolean",
        note: "Passed to Card. Node is level 2 by default.",
      },
      {
        name: "NodeHeader, NodeTitle, NodeDescription, NodeAction, NodeContent, NodeFooter",
        type: "HTMLAttributes",
        note: "Parts of the node. Each takes className and native element props.",
      },
    ],
  },
  {
    id: "ai-panel",
    group: "AI Elements: Workflow",
    title: "Panel",
    intro: "A raised surface pinned to a corner or edge of the canvas, for buttons and status.",
    sections: [
      {
        id: "position",
        title: "Positions",
        stage: "inset",
        demo: (
          <FlowDemo height="18rem">
            <Panel position="top-left">
              <Button size="sm" icon={<Plus aria-hidden="true" />}>
                Add step
              </Button>
            </Panel>
            <Panel position="top-right">
              <Button size="sm" variant="primary" icon={<Play aria-hidden="true" />}>
                Run workflow
              </Button>
            </Panel>
            <Panel position="bottom-center">2 steps</Panel>
          </FlowDemo>
        ),
        code: `<Canvas>
  <Panel position="top-left"><Button size="sm">Add step</Button></Panel>
  <Panel position="bottom-center">2 steps</Panel>
</Canvas>`,
      },
    ],
    props: [
      {
        name: "position",
        type: "PanelPosition",
        note: "top-left, top-center, top-right, bottom-left, bottom-center or bottom-right.",
      },
      { name: "...props", type: "PanelProps", note: "Any prop of the React Flow Panel." },
    ],
  },
  {
    id: "ai-toolbar",
    group: "AI Elements: Workflow",
    title: "Toolbar",
    intro:
      "Actions attached to a node. Place it inside the node component; it shows while the node is selected. Click a node to move it.",
    sections: [
      {
        id: "node",
        title: "Selected node",
        stage: "inset",
        demo: (
          <FlowDemo
            height="18rem"
            nodes={[{ ...twoNodes[1]!, type: "review", selected: true }]}
            edges={[]}
          />
        ),
        code: `function ReviewNode(props) {
  return (
    <>
      <Toolbar>
        <Button size="sm" variant="ghost" icon={<Play />}>Run</Button>
        <IconButton label="Delete step" variant="ghost" size="sm"><Trash2 /></IconButton>
      </Toolbar>
      <StepNode {...props} />
    </>
  );
}`,
      },
    ],
    props: [
      {
        name: "position",
        type: "Position",
        fallback: "Position.Bottom",
        note: "Side of the node the toolbar sits on.",
      },
      { name: "offset", type: "number", note: "Distance from the node." },
      {
        name: "isVisible",
        type: "boolean",
        note: "Force the toolbar on or off. By default it follows selection.",
      },
      {
        name: "...props",
        type: "NodeToolbarProps",
        note: "Any prop of the React Flow NodeToolbar.",
      },
    ],
  },
  {
    id: "ai-workflow",
    group: "AI Elements: Workflow",
    title: "Workflow",
    intro:
      "A support-ticket workflow built from the parts above: five nodes, animated edges between confirmed steps and a dashed edge to the step that is not live yet. The draft node is selected to show its toolbar.",
    sections: [
      {
        id: "example",
        title: "Ticket reply workflow",
        stage: "inset",
        demo: (
          <FlowDemo height="30rem" nodes={workflowNodes} edges={workflowEdges}>
            <Controls />
            <Panel position="top-right">
              <Button size="sm" variant="primary" icon={<Play aria-hidden="true" />}>
                Run workflow
              </Button>
            </Panel>
          </FlowDemo>
        ),
        code: `const nodeTypes = { step: StepNode, review: ReviewNode };
const edgeTypes = { animated: Edge.Animated, temporary: Edge.Temporary };

<Canvas
  defaultNodes={nodes}
  defaultEdges={edges}
  nodeTypes={nodeTypes}
  edgeTypes={edgeTypes}
  connectionLineComponent={Connection}
>
  <Controls />
  <Panel position="top-right">
    <Button size="sm" variant="primary">Run workflow</Button>
  </Panel>
</Canvas>`,
      },
    ],
  },
];
