import { TabsContent } from "@/components/ui/tabs";

import "./definitionTab.module.css";
import { Separator } from "./ui/separator";
import { useKindStore } from "@/store/kindStore";

export default function DefinitionTab() {
    const kind = useKindStore((state) => state.kind);
    return (
        <TabsContent value="def">
            <section>
                <h1 className="text-lg">States</h1>
                Manage States here
            </section>
            <Separator />
            <section>
                <h1 className="text-lg">Alphabet</h1>
                Manage Alphabet here
            </section>
            <Separator />
            <section>
                <h1 className="text-lg">Transitions</h1>
                Manage Transitions here
            </section>
            {kind === "pda" && (
                <>
                    <Separator />
                    <section>
                        <h1 className="text-lg">Stack</h1>
                        Manage Stack here
                    </section>
                </>
            )}
            {kind === "tm" && (
                <>
                    <Separator />
                    <section>
                        <h1 className="text-lg">Tape</h1>
                        Manage Tape here
                    </section>
                </>
            )}
        </TabsContent>
    );
}
