export type MacaronId = "KAWANISHI-2026" | "TAKARAZUKA-1887" | "UMEDA-BC4000";

export type ScaleAnswer = {
  label: string;
  value: number;
};

export type SurveyAnswers = {
  place: string;
  temperature: string;
  timeOfDay: string;
  emotion: string;
  density: ScaleAnswer;
  urbanity: ScaleAnswer;
  intimacy: ScaleAnswer;
  memoryText: string;
  scentName: string;
  recipient: string;
};

export type SurveyAnswer = {
  id: string;
  participantId: string;
  macaronId: MacaronId;
  createdAt: string;
  answers: SurveyAnswers;
};

export type AnswerKey = keyof SurveyAnswers;
