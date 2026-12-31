import { Panel } from "@xyflow/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "./ui/separator";

export default function CustomPanel() {
    const [open, setOpen] = useState(false);
    return (
        <Panel
            position="top-right"
            className={`m-0! h-full ${open ? "w-3xl" : "w-16"} transition-[width] duration-200`}
        >
            <Collapsible
                open={open}
                onOpenChange={setOpen}
                className="h-full"
            >
                <Card
                    size="sm"
                    className="h-full gap-0"
                >
                    <CardHeader className="flex flex-row items-center pb-(--card-spacing)">
                        <CollapsibleTrigger
                            render={
                                <ChevronDown
                                    className={`hover:bg-muted ${
                                        open ? "rotate-270" : "rotate-90"
                                    }`}
                                    size={24}
                                />
                            }
                        />
                        <CardTitle
                            className={`ml-4 text-nowrap ${open ? "block" : "hidden"}`}
                        >
                            Control Panel
                        </CardTitle>
                    </CardHeader>
                    <Separator />
                    <CollapsibleContent className="h-full">
                        <CardContent className="h-full">
                            Control Panel
                        </CardContent>
                    </CollapsibleContent>
                </Card>
            </Collapsible>
        </Panel>
    );
}
