import type { MacaronId, SurveyAnswer } from "@/types/survey";

type RawSample = {
  place: string; temperature: string; timeOfDay: string; emotion: string;
  density: number; urbanity: number; intimacy: number;
  memoryText: string; scentName: string; recipient: string;
};

const scaleLabels = {
  density: ["", "とても軽い", "やや軽い", "どちらでもない", "やや重い", "とても重い"],
  urbanity: ["", "とても自然的", "やや自然的", "どちらでもない", "やや都市的", "とても都市的"],
  intimacy: ["", "とても遠い", "やや遠い", "どちらでもない", "やや近い", "とても近い"],
};

const RAW: Record<MacaronId, RawSample[]> = {
  "KAWANISHI-2026": [
    { place:"水辺", temperature:"少し冷たい", timeOfDay:"夕方", emotion:"懐かしさ", density:2, urbanity:2, intimacy:5, memoryText:"雨上がりの川沿いを歩いていた記憶", scentName:"湿った夕方の水辺", recipient:"過去の自分" },
    { place:"住宅地", temperature:"ちょうどよい", timeOfDay:"朝", emotion:"安心", density:2, urbanity:2, intimacy:4, memoryText:"自転車で学校へ向かった静かな朝", scentName:"橋を渡る朝", recipient:"家族" },
    { place:"森", temperature:"冷たい", timeOfDay:"朝", emotion:"静けさ", density:1, urbanity:1, intimacy:3, memoryText:"霧の残る林で深呼吸した時間", scentName:"青い霧の入口", recipient:"未来の自分" },
    { place:"誰かの部屋", temperature:"少しあたたかい", timeOfDay:"夜", emotion:"親密さ", density:3, urbanity:2, intimacy:5, memoryText:"古いストーブのそばで話した夜", scentName:"灯りのある土の匂い", recipient:"友人" },
    { place:"駅前", temperature:"少し冷たい", timeOfDay:"夕方", emotion:"寂しさ", density:3, urbanity:3, intimacy:2, memoryText:"小雨の駅前でバスを待っていた", scentName:"濡れたロータリー", recipient:"過去の自分" },
    { place:"庭", temperature:"ちょうどよい", timeOfDay:"昼", emotion:"安心", density:2, urbanity:1, intimacy:4, memoryText:"土を触った手で麦茶を飲んだ昼", scentName:"庭土とグラス", recipient:"家族" },
    { place:"水辺", temperature:"冷たい", timeOfDay:"深夜", emotion:"違和感", density:4, urbanity:2, intimacy:2, memoryText:"夜の堤防で水音だけを聞いていた", scentName:"暗い水脈", recipient:"届けたい相手はいない" },
    { place:"住宅地", temperature:"少しあたたかい", timeOfDay:"時間がわからない", emotion:"懐かしさ", density:3, urbanity:2, intimacy:4, memoryText:"どこか知らない路地なのに帰り道に思えた", scentName:"名前のない帰路", recipient:"まだ知らない誰か" },
  ],
  "TAKARAZUKA-1887": [
    { place:"庭", temperature:"ちょうどよい", timeOfDay:"夕方", emotion:"懐かしさ", density:3, urbanity:1, intimacy:5, memoryText:"祖母の庭で花びらを集めた夕方", scentName:"庭園の余白", recipient:"家族" },
    { place:"誰かの部屋", temperature:"少しあたたかい", timeOfDay:"昼", emotion:"親密さ", density:2, urbanity:2, intimacy:5, memoryText:"カーテン越しの光と紅茶の湯気", scentName:"午後の薄いカーテン", recipient:"恋人" },
    { place:"森", temperature:"少し冷たい", timeOfDay:"朝", emotion:"静けさ", density:2, urbanity:1, intimacy:3, memoryText:"早朝の植物園をひとりで歩いた", scentName:"葉影の回廊", recipient:"未来の自分" },
    { place:"庭", temperature:"少しあたたかい", timeOfDay:"夕方", emotion:"安心", density:3, urbanity:2, intimacy:4, memoryText:"公演のあとに花壇の前で待ち合わせた", scentName:"幕間の花壇", recipient:"友人" },
    { place:"住宅地", temperature:"ちょうどよい", timeOfDay:"夜", emotion:"寂しさ", density:4, urbanity:2, intimacy:2, memoryText:"坂の上から灯りの消える家を見ていた", scentName:"坂道の残光", recipient:"過去の自分" },
    { place:"商業施設", temperature:"あたたかい", timeOfDay:"昼", emotion:"高揚", density:4, urbanity:4, intimacy:3, memoryText:"劇場へ向かう人波と磨かれた床", scentName:"ベルベットの昼", recipient:"まだ知らない誰か" },
    { place:"誰かの部屋", temperature:"少し冷たい", timeOfDay:"深夜", emotion:"違和感", density:3, urbanity:3, intimacy:2, memoryText:"知らないホテルの廊下で鍵を探した", scentName:"鍵のない客室", recipient:"届けたい相手はいない" },
    { place:"庭", temperature:"ちょうどよい", timeOfDay:"時間がわからない", emotion:"懐かしさ", density:2, urbanity:1, intimacy:4, memoryText:"本の中で見た庭に来たような気がした", scentName:"頁の中の庭", recipient:"過去の自分" },
  ],
  "UMEDA-BC4000": [
    { place:"地下", temperature:"少しあたたかい", timeOfDay:"夜", emotion:"高揚", density:5, urbanity:5, intimacy:2, memoryText:"終電前の地下街で誰かを待つ時間", scentName:"地下の熱、午後10時", recipient:"まだ知らない誰か" },
    { place:"駅前", temperature:"あたたかい", timeOfDay:"夕方", emotion:"緊張", density:4, urbanity:5, intimacy:2, memoryText:"人波に押されながら改札を探した", scentName:"交差する体温", recipient:"未来の自分" },
    { place:"商業施設", temperature:"ちょうどよい", timeOfDay:"昼", emotion:"高揚", density:4, urbanity:5, intimacy:3, memoryText:"新しいビルのガラスに空が映っていた", scentName:"反射する正午", recipient:"友人" },
    { place:"地下", temperature:"冷たい", timeOfDay:"深夜", emotion:"違和感", density:5, urbanity:5, intimacy:1, memoryText:"閉店後の通路を案内表示だけが照らしていた", scentName:"青い地下脈", recipient:"届けたい相手はいない" },
    { place:"誰かの部屋", temperature:"少しあたたかい", timeOfDay:"夜", emotion:"親密さ", density:3, urbanity:4, intimacy:5, memoryText:"高層階の窓辺で街の音を聞いた", scentName:"窓の下の都市", recipient:"恋人" },
    { place:"駅前", temperature:"少し冷たい", timeOfDay:"朝", emotion:"寂しさ", density:3, urbanity:5, intimacy:2, memoryText:"始発前の広場に清掃車だけがいた", scentName:"午前5時の駅前", recipient:"過去の自分" },
    { place:"商業施設", temperature:"あたたかい", timeOfDay:"夕方", emotion:"安心", density:4, urbanity:4, intimacy:4, memoryText:"いつもの喫茶店の席が空いていた", scentName:"雑踏のなかの席", recipient:"家族" },
    { place:"地下", temperature:"ちょうどよい", timeOfDay:"時間がわからない", emotion:"緊張", density:5, urbanity:5, intimacy:1, memoryText:"同じ場所を何度も通る長い地下通路", scentName:"出口のない午後", recipient:"未来の自分" },
  ],
};

let sequence = 0;
export const SAMPLE_DATA: SurveyAnswer[] = (Object.entries(RAW) as Array<[MacaronId, RawSample[]]>).flatMap(([macaronId, samples]) =>
  samples.map((sample, participantIndex) => {
    sequence += 1;
    return {
      id: `sample-${String(sequence).padStart(3, "0")}`,
      participantId: `P-${String(participantIndex + 1).padStart(3, "0")}`,
      macaronId,
      createdAt: new Date(Date.UTC(2026, 4, 24 + participantIndex, 9 + participantIndex)).toISOString(),
      answers: {
        place: sample.place, temperature: sample.temperature, timeOfDay: sample.timeOfDay, emotion: sample.emotion,
        density: { label: scaleLabels.density[sample.density], value: sample.density },
        urbanity: { label: scaleLabels.urbanity[sample.urbanity], value: sample.urbanity },
        intimacy: { label: scaleLabels.intimacy[sample.intimacy], value: sample.intimacy },
        memoryText: sample.memoryText, scentName: sample.scentName, recipient: sample.recipient,
      },
    };
  })
);
