"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Info, RotateCcw } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { ViewTabs, type VisualView } from "@/components/ViewTabs";
import { MacaronFilter, type MacaronFilterValue } from "@/components/MacaronFilter";
import { CollectiveView } from "@/components/CollectiveView";
import { MapView } from "@/components/MapView";
import { WordsView } from "@/components/WordsView";
import { DetailSidePanel } from "@/components/DetailSidePanel";
import { clearSurveyAnswers, getSurveyAnswers } from "@/lib/storage";
import { SAMPLE_DATA } from "@/lib/sampleData";
import { getSceneGradient } from "@/lib/visualizationMapping";
import type { MacaronId, SurveyAnswer } from "@/types/survey";

export default function VisualizePage() {
  const [stored, setStored] = useState<SurveyAnswer[] | null>(null);
  const [view, setView] = useState<VisualView>("collective");
  const [filter, setFilter] = useState<MacaronFilterValue>("ALL");
  const [selectedMacaron, setSelectedMacaron] = useState<MacaronId>("KAWANISHI-2026");
  const [selectedAnswer, setSelectedAnswer] = useState<SurveyAnswer | null>(null);

  useEffect(() => setStored(getSurveyAnswers()), []);
  const answers = useMemo(() => [...SAMPLE_DATA, ...(stored ?? [])], [stored]);
  const gradient = useMemo(() => getSceneGradient(answers), [answers]);

  const changeFilter = (next: MacaronFilterValue) => {
    setFilter(next);
    if (next !== "ALL") setSelectedMacaron(next);
    setSelectedAnswer(null);
  };
  const changeView = (next: VisualView) => { setView(next); setSelectedAnswer(null); };
  const reset = () => {
    if (!window.confirm("この端末に保存された評価データをすべて削除しますか？")) return;
    clearSurveyAnswers(); setStored([]); setSelectedAnswer(null);
  };

  return (
    <main className="visualizePage archivePage" style={{ "--scene-a": gradient[0], "--scene-b": gradient[1] } as React.CSSProperties}>
      <header className="visualHeader">
        <BrandMark />
        <div><Link href="/" className="textLink"><ArrowLeft size={16} /> 評価ページに戻る</Link><button className="resetButton" onClick={reset}><RotateCcw size={15} /> データをリセット</button></div>
      </header>

      <section className="visualIntro archiveIntro">
        <div className="eyebrow">SCENT &amp; MEMORY ARCHIVE</div>
        <h1>香りと記憶のアーカイブ</h1>
        <p>中央の柱は、香りから生まれた平均的な印象。周囲の粒子は、参加者それぞれの記憶や感覚の差分です。<br />3Dで印象を見て、地図で比べ、残された言葉を読んでください。</p>
      </section>

      <div className="archiveToolbar">
        <ViewTabs value={view} onChange={changeView} />
        <MacaronFilter value={filter} onChange={changeFilter} />
      </div>

      <div className="sampleNotice archiveNotice"><Info size={16} />比較表示のため、24件のサンプル回答にこの端末の回答{stored?.length ? `${stored.length}件` : ""}を重ねています。</div>

      <div className="viewStage">
        {view === "collective" && <CollectiveView answers={answers} filter={filter} selectedMacaron={selectedMacaron} onMacaronSelect={setSelectedMacaron} onAnswerSelect={setSelectedAnswer} />}
        {view === "map" && <MapView answers={answers} filter={filter} onSelect={setSelectedAnswer} />}
        {view === "words" && <WordsView answers={answers} filter={filter} onSelect={setSelectedAnswer} />}
      </div>

      <DetailSidePanel answer={selectedAnswer} onClose={() => setSelectedAnswer(null)} />
      {selectedAnswer && <button className="detailBackdrop" aria-label="詳細を閉じる" onClick={() => setSelectedAnswer(null)} />}
    </main>
  );
}
