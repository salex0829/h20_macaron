import { QUESTIONS } from "@/lib/questions";

export function ProgressBar({ step }: { step: number }) {
  const progress = ((step + 1) / QUESTIONS.length) * 100;
  return (
    <div className="questionProgress">
      <div className="progressMeta">
        <span>SCENT IMPRESSION</span>
        <b>{String(step + 1).padStart(2, "0")} <i>/ {String(QUESTIONS.length).padStart(2, "0")}</i></b>
      </div>
      <div className="progressTrack"><span style={{ width: `${progress}%` }} /></div>
    </div>
  );
}
