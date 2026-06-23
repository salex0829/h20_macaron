import type { MacaronId, SurveyAnswer } from "@/types/survey";
import { MACARONS } from "./macarons";

export type AverageValues = {
  density: number;
  urbanity: number;
  intimacy: number;
};

export type CollectiveAggregate = AverageValues & {
  macaronId: MacaronId;
  count: number;
  emotion: string;
  place: string;
  temperature: string;
  timeOfDay: string;
  recipient: string;
  memoryTexts: string[];
  scentNames: string[];
  answers: SurveyAnswer[];
};

type CategoryKey = "emotion" | "place" | "temperature" | "timeOfDay" | "recipient";
type TextKey = "memoryText" | "scentName";

export function groupAnswersByMacaron(answers: SurveyAnswer[]): Record<MacaronId, SurveyAnswer[]> {
  const groups: Record<MacaronId, SurveyAnswer[]> = {
    "KAWANISHI-2026": [],
    "TAKARAZUKA-1887": [],
    "UMEDA-BC4000": [],
  };
  answers.forEach((answer) => groups[answer.macaronId]?.push(answer));
  return groups;
}

export function calculateAverageValues(answers: SurveyAnswer[]): AverageValues {
  if (!answers.length) return { density: 3, urbanity: 3, intimacy: 3 };
  const total = answers.reduce((sum, answer) => ({
    density: sum.density + answer.answers.density.value,
    urbanity: sum.urbanity + answer.answers.urbanity.value,
    intimacy: sum.intimacy + answer.answers.intimacy.value,
  }), { density: 0, urbanity: 0, intimacy: 0 });
  return {
    density: total.density / answers.length,
    urbanity: total.urbanity / answers.length,
    intimacy: total.intimacy / answers.length,
  };
}

export function getMostFrequentValue(answers: SurveyAnswer[], key: CategoryKey): string {
  const counts = new Map<string, number>();
  answers.forEach((answer) => {
    const value = answer.answers[key];
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
}

export function getRepresentativeTexts(answers: SurveyAnswer[], key: TextKey, limit = 3): string[] {
  return answers.map((answer) => answer.answers[key].trim()).filter(Boolean).slice(0, limit);
}

export function calculateParticipantDiff(answer: SurveyAnswer, aggregate: AverageValues): number {
  return Math.abs(answer.answers.density.value - aggregate.density)
    + Math.abs(answer.answers.urbanity.value - aggregate.urbanity)
    + Math.abs(answer.answers.intimacy.value - aggregate.intimacy);
}

export function createCollectiveAggregate(macaronId: MacaronId, answers: SurveyAnswer[]): CollectiveAggregate {
  return {
    macaronId,
    count: answers.length,
    ...calculateAverageValues(answers),
    emotion: getMostFrequentValue(answers, "emotion"),
    place: getMostFrequentValue(answers, "place"),
    temperature: getMostFrequentValue(answers, "temperature"),
    timeOfDay: getMostFrequentValue(answers, "timeOfDay"),
    recipient: getMostFrequentValue(answers, "recipient"),
    memoryTexts: getRepresentativeTexts(answers, "memoryText", 3),
    scentNames: getRepresentativeTexts(answers, "scentName", 3),
    answers,
  };
}

export function aggregateAllMacarons(answers: SurveyAnswer[]): CollectiveAggregate[] {
  const groups = groupAnswersByMacaron(answers);
  return MACARONS.map((macaron) => createCollectiveAggregate(macaron.id, groups[macaron.id]));
}
