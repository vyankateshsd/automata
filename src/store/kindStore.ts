import { create } from "zustand";

export interface KindState {
    kind: string;
    setKind: (newKind: string) => void;
}

export const useKindStore = create<KindState>((set) => ({
    kind: "fa",
    setKind: (newKind) => set({ kind: newKind }),
}));
