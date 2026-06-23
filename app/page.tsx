"use client";

import { useEffect, useState } from "react";
import { StartScreen } from "@/components/StartScreen";
import { MacaronSelect } from "@/components/MacaronSelect";
import { QuestionStep } from "@/components/QuestionStep";
import { SurveyComplete } from "@/components/SurveyComplete";
import { getSurveyAnswers, saveSurveyAnswer } from "@/lib/storage";
import { QUESTIONS } from "@/lib/questions";
import { useSurveyStore } from "@/store/surveyStore";
import type { SurveyAnswer, SurveyAnswers } from "@/types/survey";

type View = "start" | "select" | "question" | "complete";

export default function SurveyPage() {
  const [view, setView] = useState<View>("start");
  const [savedAnswers, setSavedAnswers] = useState<SurveyAnswer[]>([]);
  const { macaronId, step, answers, begin, setAnswer, next, back, reset } = useSurveyStore();

  useEffect(() => setSavedAnswers(getSurveyAnswers()), []);

  const advance = () => {
    if (step < QUESTIONS.length - 1) {
      next();
      return;
    }
    if (!macaronId) return;
    const latestAnswers = useSurveyStore.getState().answers;
    const record: SurveyAnswer = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}`,
      participantId: "P-LOCAL",
      macaronId,
      createdAt: new Date().toISOString(),
      answers: latestAnswers as SurveyAnswers,
    };
    setSavedAnswers(saveSurveyAnswer(record));
    setView("complete");
    window.setTimeout(() => { reset(); setView("select"); }, 1600);
  };

  if (view === "start") return <StartScreen onStart={() => setView("select")} />;
  if (view === "select") return <MacaronSelect answers={savedAnswers} onSelect={(id) => { begin(id); setView("question"); }} />;
  if (view === "complete" && macaronId) return <SurveyComplete name={macaronId} />;
  if (view === "question" && macaronId) {
    return <QuestionStep macaronId={macaronId} step={step} answers={answers} onAnswer={setAnswer} onNext={advance} onBack={() => step === 0 ? setView("select") : back()} />;
  }
  return null;
}
