import { Panel } from "@xyflow/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DefinitionTab from "@/components/definitionTab";
import SimulationTab from "@/components/simulationTab";

export default function CustomPanel() {
    const [open, setOpen] = useState(true);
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
                    <CollapsibleContent className="h-full">
                        <Tabs
                            defaultValue="def"
                            className="flex h-full w-full flex-col gap-0"
                        >
                            <TabsList className="w-full">
                                <TabsTrigger value="def">
                                    Definition
                                </TabsTrigger>
                                <TabsTrigger value="sim">
                                    Simulation
                                </TabsTrigger>
                            </TabsList>
                            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
                                <DefinitionTab />
                                <SimulationTab />
                            </div>
                        </Tabs>
                    </CollapsibleContent>
                </Card>
            </Collapsible>
        </Panel>
    );
}
