import { create } from "zustand";
import type { MacaronId, SurveyAnswers } from "@/types/survey";

type DraftAnswers = Partial<SurveyAnswers>;

type SurveyStore = {
  macaronId: MacaronId | null;
  step: number;
  answers: DraftAnswers;
  begin: (id: MacaronId) => void;
  setAnswer: <K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) => void;
  next: () => void;
  back: () => void;
  reset: () => void;
};

export const useSurveyStore = create<SurveyStore>((set) => ({
  macaronId: null,
  step: 0,
  answers: {},
  begin: (macaronId) => set({ macaronId, step: 0, answers: {} }),
  setAnswer: (key, value) => set((state) => ({ answers: { ...state.answers, [key]: value } })),
  next: () => set((state) => ({ step: state.step + 1 })),
  back: () => set((state) => ({ step: Math.max(0, state.step - 1) })),
  reset: () => set({ macaronId: null, step: 0, answers: {} }),
}));
