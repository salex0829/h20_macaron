"use client";

import { useMemo, useState } from "react";
import type { SurveyAnswer } from "@/types/survey";
import type { MacaronFilterValue } from "./MacaronFilter";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";

const TEMP_OPACITY: Record<string, number> = { 冷たい: .67, "少し冷たい": .76, "ちょうどよい": .86, "少しあたたかい": .94, あたたかい: 1 };

export function MapView({ answers, filter, onSelect }: { answers: SurveyAnswer[]; filter: MacaronFilterValue; onSelect: (answer: SurveyAnswer) => void }) {
  const [hovered, setHovered] = useState<SurveyAnswer | null>(null);
  const visible = useMemo(() => filter === "ALL" ? answers : answers.filter((answer) => answer.macaronId === filter), [answers, filter]);
  const position = (answer: SurveyAnswer) => {
    const macaronOffset = answer.macaronId === "KAWANISHI-2026" ? -16 : answer.macaronId === "UMEDA-BC4000" ? 16 : 0;
    const participantNumber = Number(answer.participantId.replace(/\D/g, "")) || 9;
    return {
      x: 85 + ((answer.answers.urbanity.value - 1) / 4) * 730 + macaronOffset + (participantNumber % 2 ? -4 : 4),
      y: 485 - ((answer.answers.intimacy.value - 1) / 4) * 390 + ((participantNumber % 4) - 1.5) * 6,
    };
  };
  const hoverPosition = hovered ? position(hovered) : null;

  return (
    <section className="mapView">
      <div className="viewExplanation"><div><span>DISTRIBUTION MAP</span><h2>感覚の距離を、平面で比べる。</h2></div><p>横軸は自然から都市へ、縦軸は遠さから近さへ。点の色は感情、大きさは香りの密度を表します。</p></div>
      <div className="scatterWrap">
        <svg viewBox="0 0 900 560" role="img" aria-label="都市性と距離感の回答分布">
          <defs><pattern id="mapGrid" width="36.5" height="39" patternUnits="userSpaceOnUse"><path d="M 36.5 0 L 0 0 0 39" fill="none" stroke="#776f6817" strokeWidth="1" /></pattern></defs>
          <rect x="85" y="95" width="730" height="390" fill="url(#mapGrid)" />
          <line x1="85" y1="485" x2="815" y2="485" className="axisLine" /><line x1="85" y1="95" x2="85" y2="485" className="axisLine" />
          <text x="85" y="523" className="axisLabel">自然的</text><text x="815" y="523" textAnchor="end" className="axisLabel">都市的</text>
          <text x="48" y="485" className="axisLabel">遠い</text><text x="48" y="100" className="axisLabel">近い</text>
          <text x="450" y="548" textAnchor="middle" className="axisTitle">URBANITY</text><text x="18" y="290" textAnchor="middle" transform="rotate(-90 18 290)" className="axisTitle">INTIMACY</text>
          {visible.map((answer) => {
            const { x, y } = position(answer); const r = 5 + answer.answers.density.value * 1.8; const color = EMOTION_COLORS[answer.answers.emotion] ?? "#aaa";
            const shape = answer.macaronId === "KAWANISHI-2026" ? "circle" : answer.macaronId === "TAKARAZUKA-1887" ? "square" : "diamond";
            return <g key={answer.id} className="mapPoint" tabIndex={0} onMouseEnter={() => setHovered(answer)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(answer)} onBlur={() => setHovered(null)} onClick={() => onSelect(answer)}>
              {shape === "circle" && <circle cx={x} cy={y} r={r} fill={color} fillOpacity={TEMP_OPACITY[answer.answers.temperature] ?? .85} />}
              {shape === "square" && <rect x={x-r} y={y-r} width={r*2} height={r*2} rx="3" fill={color} fillOpacity={TEMP_OPACITY[answer.answers.temperature] ?? .85} />}
              {shape === "diamond" && <rect x={x-r*.8} y={y-r*.8} width={r*1.6} height={r*1.6} transform={`rotate(45 ${x} ${y})`} fill={color} fillOpacity={TEMP_OPACITY[answer.answers.temperature] ?? .85} />}
              <circle cx={x} cy={y} r={r+3} fill="none" stroke={color} strokeOpacity=".26" />
              <text x={x+r+6} y={y+3} className="pointLabel">{answer.answers.scentName}</text>
            </g>;
          })}
        </svg>
        {visible.map((answer) => {
          const { x, y } = position(answer);
          return <button
            key={`hit-${answer.id}`}
            className="mapPointButton"
            style={{ left: `${(x / 900) * 100}%`, top: `${(y / 560) * 100}%` }}
            aria-label={`${answer.participantId} ${answer.answers.scentName}の詳細`}
            onMouseEnter={() => setHovered(answer)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(answer)}
            onBlur={() => setHovered(null)}
            onClick={() => onSelect(answer)}
          />;
        })}
        {hovered && hoverPosition && <div className="mapTooltip" style={{ left: `${(hoverPosition.x/900)*100}%`, top: `${(hoverPosition.y/560)*100}%` }}><b>{hovered.answers.scentName}</b><span>{hovered.participantId} · {hovered.answers.emotion}</span><p>{hovered.answers.memoryText}</p></div>}
      </div>
      <div className="mapLegend"><span><i className="shapeCircle" />KAWANISHI</span><span><i className="shapeSquare" />TAKARAZUKA</span><span><i className="shapeDiamond" />UMEDA</span><em>{visible.length} PARTICIPANT NOTES</em></div>
    </section>
  );
}
