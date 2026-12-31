import { ReactFlow, Background } from "@xyflow/react";

import "@xyflow/react/style.css";

import Toolbar from "@/components/toolbar";

export default function AutomataCanvas() {
    return (
        <main className="flex-1">
            <ReactFlow>
                <Background />
                <Toolbar />
            </ReactFlow>
        </main>
    );
}
