"use client";

import { X } from "lucide-react";
import type { SurveyAnswer } from "@/types/survey";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";

export function DetailSidePanel({ answer, onClose }: { answer: SurveyAnswer | null; onClose: () => void }) {
  return (
    <aside className={`detailPanel ${answer ? "open" : ""}`} aria-hidden={!answer}>
      {answer && <>
        <div className="detailHeader">
          <span>PARTICIPANT NOTE</span>
          <button onClick={onClose} aria-label="詳細を閉じる"><X size={19} /></button>
        </div>
        <div className="participantBadge"><i style={{ background: EMOTION_COLORS[answer.answers.emotion] }} />{answer.participantId}</div>
        <h2>{answer.answers.scentName || "名前のない香り"}</h2>
        <p className="detailMemory">「{answer.answers.memoryText || "記憶はまだ記録されていません"}」</p>
        <div className="detailId">{answer.macaronId}</div>
        <dl className="detailList">
          <div><dt>場所</dt><dd>{answer.answers.place}</dd></div>
          <div><dt>温度</dt><dd>{answer.answers.temperature}</dd></div>
          <div><dt>時間帯</dt><dd>{answer.answers.timeOfDay}</dd></div>
          <div><dt>感情</dt><dd>{answer.answers.emotion}</dd></div>
          <div><dt>密度</dt><dd>{answer.answers.density.label}<b>{answer.answers.density.value}.0</b></dd></div>
          <div><dt>都市性</dt><dd>{answer.answers.urbanity.label}<b>{answer.answers.urbanity.value}.0</b></dd></div>
          <div><dt>距離感</dt><dd>{answer.answers.intimacy.label}<b>{answer.answers.intimacy.value}.0</b></dd></div>
          <div><dt>届けたい相手</dt><dd>{answer.answers.recipient}</dd></div>
        </dl>
        <small className="detailDate">RECORDED · {new Date(answer.createdAt).toLocaleDateString("ja-JP")}</small>
      </>}
    </aside>
  );
}
