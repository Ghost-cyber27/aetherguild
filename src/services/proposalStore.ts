import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ProposalProps } from "../utils/types";

interface ProposalState {
  data: ProposalProps | null;
  setData: (quest: ProposalProps) => void;
}

export const useDataStore = create<ProposalState>()(
  persist(
    (set) => ({
      data: null,

      setData: (quest) => {
        console.log(quest);
        set({
          data: quest,
        });
      },
    }),
    {
      name: "data-storage",
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        data: state.data,
      }),
    },
  ),
);
