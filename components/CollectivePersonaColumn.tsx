"use client";

import { Html } from "@react-three/drei";
import { useMemo } from "react";
import { Color } from "three";
import type { CollectiveAggregate } from "@/lib/aggregateAnswers";
import { calculateParticipantDiff } from "@/lib/aggregateAnswers";
import { EMOTION_COLORS, LAYER_META } from "@/lib/visualizationMapping";
import { LayerDisk } from "./LayerDisk";
import { ParticipantParticle } from "./ParticipantParticle";
import type { SurveyAnswer } from "@/types/survey";

function personaColor(base: string, temperature: string, time: string, index: number): string {
  const color = new Color(base);
  if (temperature.includes("あたたかい")) color.lerp(new Color("#ffad78"), 0.18);
  if (temperature.includes("冷たい")) color.lerp(new Color("#83c9ef"), 0.18);
  color.lerp(new Color(LAYER_META[index].base), 0.28);
  if (time === "深夜") color.multiplyScalar(0.72);
  if (time === "夜") color.multiplyScalar(0.84);
  if (time === "朝") color.lerp(new Color("#fffbe7"), 0.16);
  return `#${color.getHexString()}`;
}

export function CollectivePersonaColumn({ aggregate, position, scale, active, onPersonaSelect, onAnswerSelect }: {
  aggregate: CollectiveAggregate;
  position: [number, number, number];
  scale: number;
  active: boolean;
  onPersonaSelect: () => void;
  onAnswerSelect: (answer: SurveyAnswer) => void;
}) {
  const base = EMOTION_COLORS[aggregate.emotion] ?? "#cfb9d9";
  const colors = useMemo(() => LAYER_META.map((_, index) => personaColor(base, aggregate.temperature, aggregate.timeOfDay, index)), [base, aggregate.temperature, aggregate.timeOfDay]);
  const thickness = 0.12 + aggregate.density * 0.034;
  const opacity = aggregate.timeOfDay === "深夜" ? 0.68 : aggregate.timeOfDay === "夜" ? 0.75 : 0.86;

  return (
    <group position={position} scale={scale} onClick={(event) => { event.stopPropagation(); onPersonaSelect(); }}>
      <group scale={active ? 1.06 : 1}>
        {LAYER_META.map((layer, index) => <LayerDisk key={layer.key} index={index} color={colors[index]} thickness={index === 4 ? thickness * 1.25 : thickness} geometric={aggregate.urbanity >= 3.55} phase={position[0] * 0.33} opacity={opacity} />)}
        <mesh position={[0, -1.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.74, 0.018, 8, 48]} />
          <meshBasicMaterial color="#fff" transparent opacity={0.62} />
        </mesh>
      </group>
      {aggregate.answers.map((answer, index) => {
        const diff = calculateParticipantDiff(answer, aggregate);
        return <ParticipantParticle key={answer.id} answer={answer} radius={1.5 + diff * 0.6} angle={(index / aggregate.answers.length) * Math.PI * 2 + position[0]} onSelect={onAnswerSelect} />;
      })}
      <Html center position={[0, -2.45, 0]} distanceFactor={9} zIndexRange={[10, 0]}><button className={`persona3dLabel ${active ? "active" : ""}`} onClick={onPersonaSelect}><b>{aggregate.macaronId.split("-")[0]}</b><span>{aggregate.count} responses</span></button></Html>
    </group>
  );
}
