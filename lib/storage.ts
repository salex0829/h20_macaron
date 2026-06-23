import type { MacaronId, SurveyAnswer } from "@/types/survey";

export const STORAGE_KEY = "macaron-sensory-answers";

export function getSurveyAnswers(): SurveyAnswer[] {
  if (typeof window === "undefined") return [];
  try {
    const data = window.localStorage.getItem(STORAGE_KEY);
    const answers = data ? (JSON.parse(data) as Array<SurveyAnswer & { participantId?: string }>) : [];
    return answers.map((answer) => ({ ...answer, participantId: answer.participantId ?? "P-LOCAL" }));
  } catch {
    return [];
  }
}

export function saveSurveyAnswer(answer: SurveyAnswer): SurveyAnswer[] {
  if (typeof window === "undefined") return [];
  const next = [...getSurveyAnswers().filter((item) => item.macaronId !== answer.macaronId), answer];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function clearSurveyAnswers(): void {
  if (typeof window !== "undefined") window.localStorage.removeItem(STORAGE_KEY);
}

export function hasAnswered(macaronId: MacaronId): boolean {
  return getSurveyAnswers().some((answer) => answer.macaronId === macaronId);
}
