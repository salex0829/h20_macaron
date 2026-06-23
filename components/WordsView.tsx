"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { SurveyAnswer } from "@/types/survey";
import type { MacaronFilterValue } from "./MacaronFilter";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";

type SortValue = "newest" | "density" | "urbanity" | "intimacy";

export function WordsView({ answers, filter, onSelect }: { answers: SurveyAnswer[]; filter: MacaronFilterValue; onSelect: (answer: SurveyAnswer) => void }) {
  const [emotion, setEmotion] = useState("ALL");
  const [place, setPlace] = useState("ALL");
  const [time, setTime] = useState("ALL");
  const [sort, setSort] = useState<SortValue>("newest");
  const options = (key: "emotion" | "place" | "timeOfDay") => [...new Set(answers.map((answer) => answer.answers[key]))];
  const visible = useMemo(() => {
    const result = answers.filter((answer) => (filter === "ALL" || answer.macaronId === filter) && (emotion === "ALL" || answer.answers.emotion === emotion) && (place === "ALL" || answer.answers.place === place) && (time === "ALL" || answer.answers.timeOfDay === time));
    return result.sort((a, b) => sort === "newest" ? +new Date(b.createdAt) - +new Date(a.createdAt) : b.answers[sort].value - a.answers[sort].value);
  }, [answers, filter, emotion, place, time, sort]);

  return (
    <section className="wordsView">
      <div className="viewExplanation"><div><span>WORDS ARCHIVE</span><h2>記憶の断片を、言葉で読む。</h2></div><p>名前をつけた瞬間、香りは小さな物語になります。参加者が残した風景を一枚ずつめくってください。</p></div>
      <div className="wordsControls">
        <label>EMOTION<select value={emotion} onChange={(e) => setEmotion(e.target.value)}><option value="ALL">すべて</option>{options("emotion").map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>PLACE<select value={place} onChange={(e) => setPlace(e.target.value)}><option value="ALL">すべて</option>{options("place").map((value) => <option key={value}>{value}</option>)}</select></label>
        <label>TIME<select value={time} onChange={(e) => setTime(e.target.value)}><option value="ALL">すべて</option>{options("timeOfDay").map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="sortControl">SORT<select value={sort} onChange={(e) => setSort(e.target.value as SortValue)}><option value="newest">新しい順</option><option value="density">密度が高い順</option><option value="urbanity">都市性が高い順</option><option value="intimacy">距離感が近い順</option></select></label>
      </div>
      <div className="wordsCount">{String(visible.length).padStart(2,"0")} NOTES</div>
      <div className="wordsGrid">
        {visible.map((answer, index) => <button key={answer.id} className="wordCard" onClick={() => onSelect(answer)}>
          <span className="wordCardTop"><i>{answer.participantId}</i><b style={{ background: EMOTION_COLORS[answer.answers.emotion] }}>{answer.answers.emotion}</b></span>
          <small>{answer.macaronId}</small>
          <h3>{answer.answers.scentName || "名前のない香り"}</h3>
          <p>「{answer.answers.memoryText || "まだ言葉になっていない記憶"}」</p>
          <div><span>{answer.answers.place}</span><span>{answer.answers.timeOfDay}</span><span>→ {answer.answers.recipient}</span><ArrowUpRight size={16} /></div>
          <em>{String(index + 1).padStart(2,"0")}</em>
        </button>)}
      </div>
    </section>
  );
}
