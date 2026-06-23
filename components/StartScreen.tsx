"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="startPage">
      <header className="siteHeader">
        <BrandMark />
        <span className="edition">SENSORY ARCHIVE · 2026</span>
      </header>

      <section className="startHero">
        <motion.div
          className="startCopy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="eyebrow"><Sparkles size={14} /> A SCENT ATLAS</div>
          <h1>色のない<br /><em>マカロン</em></h1>
          <p className="heroLead">白いひと粒から、<br />まだ見ぬ風景を描く。</p>
          <p className="heroBody">
            これから3種類のマカロンの香りを体験します。<br />
            地域名や正解を当てることが目的ではありません。香りから浮かぶ風景、温度、感情、記憶を自由に記録してください。
          </p>
          <button className="primaryButton" onClick={onStart}>
            はじめる <span><ArrowRight size={19} /></span>
          </button>
          <p className="duration">所要時間：約8分　／　回答はこの端末に保存されます</p>
        </motion.div>

        <motion.div
          className="heroObject"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          aria-hidden="true"
        >
          <span className="orbit orbitOne" />
          <span className="orbit orbitTwo" />
          <span className="scentDot dotOne" />
          <span className="scentDot dotTwo" />
          <span className="scentDot dotThree" />
          <div className="macaronVisual">
            <div className="macaronShell topShell" />
            <div className="macaronCream" />
            <div className="macaronShell bottomShell" />
          </div>
          <span className="objectLabel labelA">SCENT<br />NO. 01–03</span>
          <span className="objectLabel labelB">MEMORY<br />IN LAYERS</span>
        </motion.div>
      </section>
      <div className="startFooter"><span>34.827°N</span><span>135.416°E</span><span>FIELD NOTES / 001</span></div>
    </main>
  );
}
