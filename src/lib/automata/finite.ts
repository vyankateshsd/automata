import type {
    Sym,
    BaseTransition,
    Epsilon,
    BaseAutomaton,
    BaseConfiguration,
} from "./common";

export type FA_Config = BaseConfiguration & {
    type: "fa";
    remaining: Sym[];
};
export type FA_Transition = BaseTransition & {
    type: "fa";
    inputConsume: Sym | Epsilon;
};
export type FA = BaseAutomaton<FA_Transition> & { type: "fa" };
