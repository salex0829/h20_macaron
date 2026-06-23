"use client";

import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Mesh } from "three";
import type { SurveyAnswer } from "@/types/survey";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";

const TIME_LIGHT: Record<string, number> = { 朝: 0.45, 昼: 0.5, 夕方: 0.38, 夜: 0.22, 深夜: 0.14, "時間がわからない": 0.3 };

export function ParticipantParticle({ answer, radius, angle, onSelect }: { answer: SurveyAnswer; radius: number; angle: number; onSelect: (answer: SurveyAnswer) => void }) {
  const ref = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const x = Math.cos(angle) * radius + (answer.answers.urbanity.value - 3) * 0.12;
  const z = Math.sin(angle) * radius + (answer.answers.intimacy.value - 3) * 0.15;
  const y = (answer.answers.density.value - 3) * 0.34;
  const size = 0.12 + answer.answers.density.value * 0.035;
  const warm = answer.answers.temperature.includes("あたたかい");
  const cold = answer.answers.temperature.includes("冷たい");

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = y + Math.sin(clock.elapsedTime * 0.8 + angle * 2) * 0.12;
    ref.current.rotation.x += 0.004;
    ref.current.rotation.y += 0.006;
    const target = hovered ? size * 1.5 : size;
    ref.current.scale.x += (target - ref.current.scale.x) * 0.12;
    ref.current.scale.y += (target - ref.current.scale.y) * 0.12;
    ref.current.scale.z += (target - ref.current.scale.z) * 0.12;
  });

  return (
    <mesh
      ref={ref}
      position={[x, y, z]}
      scale={size}
      onPointerEnter={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = "pointer"; }}
      onPointerLeave={() => { setHovered(false); document.body.style.cursor = "default"; }}
      onClick={(event) => { event.stopPropagation(); onSelect(answer); }}
    >
      {answer.answers.urbanity.value >= 4 ? <octahedronGeometry args={[1, 0]} /> : <sphereGeometry args={[1, 18, 18]} />}
      <meshStandardMaterial
        color={EMOTION_COLORS[answer.answers.emotion] ?? "#d8cabf"}
        emissive={warm ? "#ffb36e" : cold ? "#8fc8ef" : EMOTION_COLORS[answer.answers.emotion]}
        emissiveIntensity={TIME_LIGHT[answer.answers.timeOfDay] ?? 0.25}
        transparent opacity={0.9} roughness={0.35}
      />
      {hovered && <Html center distanceFactor={8} zIndexRange={[20, 0]}><div className="particleTooltip"><b>{answer.answers.scentName}</b><span>{answer.participantId} · {answer.answers.emotion}</span><p>{answer.answers.memoryText}</p></div></Html>}
    </mesh>
  );
}
