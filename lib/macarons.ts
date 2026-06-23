import type { MacaronId } from "@/types/survey";

export const MACARONS: ReadonlyArray<{
  id: MacaronId;
  label: string;
  description: string;
  shortName: string;
  index: string;
  colors: [string, string];
}> = [
  {
    id: "KAWANISHI-2026",
    label: "KAWANISHI-2026",
    shortName: "KAWANISHI",
    index: "01",
    description: "水辺、土壌、生活の気配が重なる香り",
    colors: ["#b9e4d0", "#c8dcf5"],
  },
  {
    id: "TAKARAZUKA-1887",
    label: "TAKARAZUKA-1887",
    shortName: "TAKARAZUKA",
    index: "02",
    description: "庭園、余白、記憶の奥行きを感じる香り",
    colors: ["#efc3d7", "#d8c7ec"],
  },
  {
    id: "UMEDA-BC4000",
    label: "UMEDA-BC4000",
    shortName: "UMEDA",
    index: "03",
    description: "都市の密度、地下、人工物の熱を含む香り",
    colors: ["#f8d58a", "#f3ad9c"],
  },
] as const;
