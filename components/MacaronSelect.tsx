"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Layers3 } from "lucide-react";
import { MACARONS } from "@/lib/macarons";
import type { MacaronId, SurveyAnswer } from "@/types/survey";
import { BrandMark } from "./BrandMark";

export function MacaronSelect({ answers, onSelect }: { answers: SurveyAnswer[]; onSelect: (id: MacaronId) => void }) {
  const complete = answers.length === MACARONS.length;

  return (
    <main className="selectPage">
      <header className="siteHeader">
        <BrandMark />
        <Link className="textLink" href="/visualize"><Layers3 size={17} /> アーカイブを見る</Link>
      </header>
      <section className="selectIntro">
        <div>
          <div className="eyebrow">CHOOSE A SCENT</div>
          <h1>{complete ? "3つの都市が、\n立ち上がりました。" : "記録する香りを\n選んでください。"}</h1>
        </div>
        <p>{complete ? "あなたの感覚が、香りと記憶の層になりました。3つの記録をたどってみましょう。" : "順番は自由です。ひとつのマカロンにつき10の問いをたどり、香りの輪郭を記録します。"}</p>
      </section>

      <div className="selectionProgress" aria-label={`${answers.length}件完了`}>
        <span>{String(answers.length).padStart(2, "0")} / 03 RECORDED</span>
        <div><i style={{ width: `${(answers.length / 3) * 100}%` }} /></div>
      </div>

      <section className="macaronGrid">
        {MACARONS.map((macaron, index) => {
          const answered = answers.some((item) => item.macaronId === macaron.id);
          return (
            <motion.button
              key={macaron.id}
              className={`macaronCard ${answered ? "isAnswered" : ""}`}
              disabled={answered}
              onClick={() => onSelect(macaron.id)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: answered ? 0.58 : 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="cardTop"><b>{macaron.index}</b><i>{answered ? <><Check size={14} /> 評価済み</> : "未評価"}</i></span>
              <span className="miniMacaron" style={{ "--macaron-a": macaron.colors[0], "--macaron-b": macaron.colors[1] } as React.CSSProperties}><i /></span>
              <span className="cardTitle">{macaron.shortName}<small>{macaron.id.split("-").slice(1).join("-")}</small></span>
              <span className="cardDescription">{macaron.description}</span>
              <span className="cardAction">{answered ? "RECORDED" : <>この香りを記録する <ArrowRight size={16} /></>}</span>
            </motion.button>
          );
        })}
      </section>

      {complete && (
        <motion.div className="allComplete" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div><Check size={18} /><span><b>すべての評価が完了しました</b><small>3つの香りの記録が保存されています</small></span></div>
          <Link href="/visualize" className="primaryButton">ビジュアライズを見る <span><ArrowRight size={19} /></span></Link>
        </motion.div>
      )}
    </main>
  );
}
