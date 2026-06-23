import type { AnswerKey } from "@/types/survey";

export type Question = {
  key: AnswerKey;
  title: string;
  eyebrow: string;
  type: "choice" | "scale" | "text";
  options?: string[];
  poles?: [string, string];
  placeholder?: string;
  hint?: string;
};

export const QUESTIONS: Question[] = [
  { key: "place", eyebrow: "SCENE", title: "この香りから最初に\n浮かんだ場所は？", type: "choice", options: ["駅前", "住宅地", "庭", "地下", "水辺", "森", "商業施設", "誰かの部屋"] },
  { key: "temperature", eyebrow: "TEMPERATURE", title: "この香りの温度は？", type: "choice", options: ["冷たい", "少し冷たい", "ちょうどよい", "少しあたたかい", "あたたかい"] },
  { key: "timeOfDay", eyebrow: "TIME", title: "この香りの時間帯は？", type: "choice", options: ["朝", "昼", "夕方", "夜", "深夜", "時間がわからない"] },
  { key: "emotion", eyebrow: "EMOTION", title: "この香りに近い感情は？", type: "choice", options: ["安心", "懐かしさ", "高揚", "静けさ", "違和感", "寂しさ", "親密さ", "緊張"] },
  { key: "density", eyebrow: "DENSITY", title: "この香りの密度は？", type: "scale", poles: ["軽い", "重い"], options: ["とても軽い", "やや軽い", "どちらでもない", "やや重い", "とても重い"], hint: "直感にいちばん近い点を選んでください" },
  { key: "urbanity", eyebrow: "URBANITY", title: "この香りの都市性は？", type: "scale", poles: ["自然的", "都市的"], options: ["とても自然的", "やや自然的", "どちらでもない", "やや都市的", "とても都市的"] },
  { key: "intimacy", eyebrow: "DISTANCE", title: "この香りの距離感は？", type: "scale", poles: ["遠い", "近い"], options: ["とても遠い", "やや遠い", "どちらでもない", "やや近い", "とても近い"] },
  { key: "memoryText", eyebrow: "MEMORY", title: "この香りからどんな思い出や\n記憶を思い出しましたか？", type: "text", placeholder: "例：祖母の家、雨上がりの道、学校帰りの夕方、誰かを待っていた時間など", hint: "短い言葉でも、まとまっていなくても大丈夫です" },
  { key: "scentName", eyebrow: "NAMING", title: "この香りに名前を\nつけるなら？", type: "text", placeholder: "例：午後4時の地下街、湿った庭の記憶、眠る駅前 など", hint: "あなたにしかつけられない名前を、ひとつ" },
  { key: "recipient", eyebrow: "DELIVERY", title: "この香りを誰かに届けるなら、\n誰に届けたいですか？", type: "choice", options: ["家族", "友人", "恋人", "過去の自分", "未来の自分", "まだ知らない誰か", "届けたい相手はいない"] },
];
