import type { Pin } from "@/types";
import { create } from "zustand";

type States = {
  pinsVisible: boolean;
  togglePinsVisibility: () => void;
  selectedPin: Pin | null;
  setSelectedPin: (pin: Pin) => void;
  resetSelectedPin: () => void;
};

export const usePins = create<States>((set) => ({
  pinsVisible: true,
  togglePinsVisibility: () =>
    set((state) => ({ pinsVisible: !state.pinsVisible })),
  selectedPin: null,
  setSelectedPin: (pin: Pin | null) => set({ selectedPin: pin }),
  resetSelectedPin: () => set({ selectedPin: null }),
}));
