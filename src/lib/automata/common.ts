export type Sym = string & { readonly __brand: "Sym" };

export const EPSILON = "ε"; // U+03B5
export type Epsilon = typeof EPSILON;
export const BLANK = "□"; // U+25A1
export type Blank = typeof BLANK;

export const isSym = (text: string): text is Sym => /^[\x21-\x7E]$/.test(text);

export type BaseConfiguration = {
    state: string[];
};

export type BaseTransition = {
    currState: string;
    nextState: string;
};

export type BaseAutomaton<T extends BaseTransition> = {
    inputAlpha: Sym[];
    states: string[];
    initialState: string;
    finalStates: string[];
    transitions: T[];
};

export type Step<C extends BaseConfiguration, T extends BaseTransition> = {
    from: C;
    to: C;
    via: T;
};

export type Simulator<
    A extends BaseAutomaton<BaseTransition>,
    C extends BaseConfiguration,
> = {
    initial(automaton: A, input: Sym[]): C;
    next(automaton: A, config: C): Step<C, A["transitions"][number]>[];
    isAccepting(automaton: A, config: C): boolean;
    id(config: C): string;
};
