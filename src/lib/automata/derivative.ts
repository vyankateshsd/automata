import type { FA_Config, FA_Transition, FA } from "./finite";
import type { PDA_Config, PDA_Transition, PDA } from "./pushdown";
import type { TM_Config, TM_Transition, TM } from "./turing";

export type Config = FA_Config | PDA_Config | TM_Config;
export type Transition = FA_Transition | PDA_Transition | TM_Transition;
export type Automaton = FA | PDA | TM;
