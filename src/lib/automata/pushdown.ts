import type {
    Sym,
    BaseTransition,
    Epsilon,
    BaseAutomaton,
    BaseConfiguration,
} from "./common";

export type PDA_Config = BaseConfiguration & {
    type: "pda";
    remaining: Sym[];
    stack: Sym[];
};

export type PDA_Transition = BaseTransition & {
    type: "pda";
    inputConsume: Sym | Epsilon;
    stackConsume: Sym | Epsilon;
    stackPush: Sym[];
};

export type PDA = BaseAutomaton<PDA_Transition> & {
    type: "pda";
    stackAlpha: Sym[];
    initialStack: Sym;
    acceptOn: "stack_empty" | "final" | "either" | "both";
};
