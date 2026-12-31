import { Button } from "@/components/ui/button";
import { useKindStore } from "@/store/kindStore";

const labels = {
    fa: "Finite Automata",
    pda: "Pushdown Automata",
    tm: "Turing Machine",
} as const;

export default function NavBar() {
    const { kind, setKind } = useKindStore((state) => state);
    return (
        <nav className="flex h-20 items-center justify-between border-b bg-card/50 shadow-md">
            <h1 className="ml-8 text-2xl">Automata Simulator</h1>
            <ul className="flex h-full">
                {Object.entries(labels).map(([key, value]) => (
                    <li
                        key={key}
                        className={`h-full border-b-4 ${
                            kind === key
                                ? "border-primary"
                                : "border-transparent"
                        }`}
                    >
                        <Button
                            variant="ghost"
                            className="h-full"
                            aria-pressed={kind === key}
                            onClick={() => setKind(key)}
                        >
                            {value}
                        </Button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
