"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QUESTIONS } from "@/lib/questions";
import { MACARONS } from "@/lib/macarons";
import type { MacaronId, ScaleAnswer, SurveyAnswers } from "@/types/survey";
import { ProgressBar } from "./ProgressBar";

type Props = {
  macaronId: MacaronId;
  step: number;
  answers: Partial<SurveyAnswers>;
  onAnswer: <K extends keyof SurveyAnswers>(key: K, value: SurveyAnswers[K]) => void;
  onNext: () => void;
  onBack: () => void;
};

export function QuestionStep({ macaronId, step, answers, onAnswer, onNext, onBack }: Props) {
  const question = QUESTIONS[step];
  const macaron = MACARONS.find((item) => item.id === macaronId)!;
  const current = answers[question.key];

  const choose = (option: string, index: number) => {
    if (question.type === "scale") onAnswer(question.key as "density", { label: option, value: index + 1 } as ScaleAnswer);
    else onAnswer(question.key as "place", option);
    window.setTimeout(onNext, 280);
  };

  const textValue = typeof current === "string" ? current : "";

  return (
    <main className="questionPage">
      <header className="questionHeader">
        <button className="roundBack" onClick={onBack} aria-label="前に戻る"><ArrowLeft size={19} /></button>
        <span className="questionMacaron"><i style={{ background: `linear-gradient(135deg, ${macaron.colors[0]}, ${macaron.colors[1]})` }} />{macaron.label}</span>
        <span className="autosave">● AUTO SAVED</span>
      </header>
      <ProgressBar step={step} />

      <AnimatePresence mode="wait">
        <motion.section
          className="questionContent"
          key={question.key}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.25 }}
        >
          <div className="eyebrow">{question.eyebrow}</div>
          <h1>{question.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          {question.hint && <p className="questionHint">{question.hint}</p>}

          {question.type === "choice" && (
            <div className={`choiceGrid ${question.options!.length > 6 ? "wide" : ""}`}>
              {question.options!.map((option, index) => (
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  key={option}
                  className={current === option ? "selected" : ""}
                  onClick={() => choose(option, index)}
                >
                  <i>{String.fromCharCode(65 + index)}</i>{option}<span>↗</span>
                </motion.button>
              ))}
            </div>
          )}

          {question.type === "scale" && (
            <div className="scaleWrap">
              <div className="scalePoles"><span>{question.poles![0]}</span><i>感覚のグラデーション</i><span>{question.poles![1]}</span></div>
              <div className="scaleButtons">
                {question.options!.map((option, index) => {
                  const selected = typeof current === "object" && current !== null && "value" in current && current.value === index + 1;
                  return <motion.button whileTap={{ scale: 0.9 }} className={selected ? "selected" : ""} key={option} onClick={() => choose(option, index)}><b>{index + 1}</b><i /><span>{option}</span></motion.button>;
                })}
              </div>
            </div>
          )}

          {question.type === "text" && (
            <div className="textAnswer">
              <textarea
                autoFocus
                maxLength={160}
                value={textValue}
                placeholder={question.placeholder}
                onChange={(event) => onAnswer(question.key as "memoryText", event.target.value)}
              />
              <span>{textValue.length} / 160</span>
              <button className="primaryButton" disabled={!textValue.trim()} onClick={onNext}>次へ進む <em><ArrowRight size={19} /></em></button>
            </div>
          )}
        </motion.section>
      </AnimatePresence>
      <footer className="questionFooter"><button onClick={onBack}><ArrowLeft size={15} /> 前の質問へ</button><span>答えに正解はありません。最初の感覚を大切に。</span></footer>
    </main>
  );
}
