import type { SurveyAnswer } from "@/types/survey";

export const EMOTION_COLORS: Record<string, string> = {
  安心: "#92d3aa",
  懐かしさ: "#f3ad78",
  高揚: "#f38aaa",
  静けさ: "#94cbea",
  違和感: "#a992d3",
  寂しさ: "#849db8",
  親密さ: "#f28d7e",
  緊張: "#c9d94d",
};

export const TIME_BACKGROUNDS: Record<string, [string, string]> = {
  朝: ["#f9f4db", "#dcecf2"],
  昼: ["#f8f5ec", "#dff0eb"],
  夕方: ["#f8dfc9", "#e3cfdf"],
  夜: ["#d8d5eb", "#b9c8df"],
  深夜: ["#bfc1d5", "#969cb7"],
  時間がわからない: ["#f5efe5", "#dfe6e0"],
};

export const LAYER_META = [
  { key: "place", name: "PLACE", base: "#badbc9" },
  { key: "temperature", name: "TEMP", base: "#f5ba9d" },
  { key: "timeOfDay", name: "TIME", base: "#f4da80" },
  { key: "emotion", name: "EMOTION", base: "#e79ab6" },
  { key: "density", name: "DENSITY", base: "#bdaddd" },
  { key: "urbanity", name: "URBANITY", base: "#8fcad4" },
  { key: "intimacy", name: "DISTANCE", base: "#ee927d" },
  { key: "memoryText", name: "MEMORY", base: "#cbd890" },
] as const;

export const SAMPLE_ANSWERS: SurveyAnswer[] = [
  {
    id: "sample-kawanishi", participantId: "P-001", macaronId: "KAWANISHI-2026", createdAt: "2026-01-01T00:00:00.000Z",
    answers: { place: "水辺", temperature: "少し冷たい", timeOfDay: "朝", emotion: "安心", density: { label: "やや軽い", value: 2 }, urbanity: { label: "やや自然的", value: 2 }, intimacy: { label: "やや近い", value: 4 }, memoryText: "雨上がりの川沿いを歩いた朝", scentName: "水面の朝", recipient: "未来の自分" },
  },
  {
    id: "sample-takarazuka", participantId: "P-001", macaronId: "TAKARAZUKA-1887", createdAt: "2026-01-01T00:00:00.000Z",
    answers: { place: "庭", temperature: "ちょうどよい", timeOfDay: "夕方", emotion: "懐かしさ", density: { label: "どちらでもない", value: 3 }, urbanity: { label: "とても自然的", value: 1 }, intimacy: { label: "とても近い", value: 5 }, memoryText: "祖母の庭で過ごした長い夕方", scentName: "庭園の余白", recipient: "家族" },
  },
  {
    id: "sample-umeda", participantId: "P-001", macaronId: "UMEDA-BC4000", createdAt: "2026-01-01T00:00:00.000Z",
    answers: { place: "地下", temperature: "少しあたたかい", timeOfDay: "夜", emotion: "高揚", density: { label: "とても重い", value: 5 }, urbanity: { label: "とても都市的", value: 5 }, intimacy: { label: "やや遠い", value: 2 }, memoryText: "終電前の地下街で誰かを待つ時間", scentName: "地下の熱、午後10時", recipient: "まだ知らない誰か" },
  },
];

export function getSceneGradient(answers: SurveyAnswer[]): [string, string] {
  const counts = answers.reduce<Record<string, number>>((acc, answer) => {
    acc[answer.answers.timeOfDay] = (acc[answer.answers.timeOfDay] ?? 0) + 1;
    return acc;
  }, {});
  const time = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "時間がわからない";
  return TIME_BACKGROUNDS[time] ?? TIME_BACKGROUNDS["時間がわからない"];
}
