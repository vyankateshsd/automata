import { ControlButton, Controls } from "@xyflow/react";
import { Ellipsis, RedoIcon, UndoIcon } from "lucide-react";

export default function Toolbar() {
    return (
        <Controls
            position="top-center"
            orientation="horizontal"
            showZoom={false}
            showInteractive={false}
        >
            <ControlButton>
                <UndoIcon className="fill-none!" />
            </ControlButton>
            <ControlButton>
                <RedoIcon className="fill-none!" />
            </ControlButton>
            <ControlButton>
                <Ellipsis className="fill-none!" />
            </ControlButton>
        </Controls>
    );
}
