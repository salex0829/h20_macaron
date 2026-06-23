import { Clock3, MapPin } from "lucide-react";
import { MACARONS } from "@/lib/macarons";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";
import type { SurveyAnswer } from "@/types/survey";

export function AnswerSummaryCard({ answer, highlighted = false }: { answer: SurveyAnswer; highlighted?: boolean }) {
  const macaron = MACARONS.find((item) => item.id === answer.macaronId)!;
  return (
    <article className={`summaryCard ${highlighted ? "highlighted" : ""}`}>
      <div className="summaryTop"><span>{macaron.index}</span><i style={{ background: EMOTION_COLORS[answer.answers.emotion] }}>{answer.answers.emotion}</i></div>
      <h3>{answer.answers.scentName || macaron.shortName}</h3>
      <p>「{answer.answers.memoryText || "まだ名前のない記憶"}」</p>
      <div className="summaryMeta"><span><MapPin size={13} /> {answer.answers.place}</span><span><Clock3 size={13} /> {answer.answers.timeOfDay}</span></div>
      <small>{macaron.label}</small>
    </article>
  );
}
