import type {
    Sym,
    Blank,
    BaseTransition,
    BaseAutomaton,
    BaseConfiguration,
} from "./common";

export type TM_Config = BaseConfiguration & {
    type: "tm";
    tape: (Sym | Blank)[];
    head: number;
};

export type TM_Transition = BaseTransition & {
    type: "tm";
    tapeRead: Sym | Blank;
    tapeWrite: Sym | Blank;
    move: "left" | "right" | "stay";
};

export type TM = BaseAutomaton<TM_Transition> & {
    type: "tm";
    tapeAlpha: (Sym | Blank)[];
};
