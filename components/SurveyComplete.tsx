"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function SurveyComplete({ name }: { name: string }) {
  return (
    <main className="completePage">
      <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}>
        <span className="completeIcon"><Check size={34} /></span>
        <div className="eyebrow">SCENT RECORDED</div>
        <h1>ひとつの都市が<br />記録されました。</h1>
        <p>{name} の香りが、あなたの記憶の層として保存されました。</p>
        <span className="saving">選択画面へ戻っています…</span>
      </motion.div>
    </main>
  );
}
