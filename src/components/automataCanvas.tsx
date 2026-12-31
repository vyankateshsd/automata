import { ReactFlow, Background } from "@xyflow/react";

import "@xyflow/react/style.css";

export default function AutomataCanvas() {
    return (
        <main className="flex-1">
            <ReactFlow>
                <Background />
            </ReactFlow>
        </main>
    );
}
