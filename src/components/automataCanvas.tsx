import { ReactFlow, Background } from "@xyflow/react";

import "@xyflow/react/style.css";

import Toolbar from "@/components/toolbar";
import CustomPanel from "@/components/customPanel";

export default function AutomataCanvas() {
    return (
        <main className="flex-1">
            <ReactFlow>
                <Background />
                <Toolbar />
                <CustomPanel />
            </ReactFlow>
        </main>
    );
}
