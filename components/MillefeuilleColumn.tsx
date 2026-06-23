"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import type { SurveyAnswer } from "@/types/survey";
import { EMOTION_COLORS, LAYER_META } from "@/lib/visualizationMapping";
import { LayerDisk } from "./LayerDisk";

type Props = {
  answer: SurveyAnswer;
  x: number;
  active: boolean;
  scale?: number;
  onHover: (answer: SurveyAnswer | null) => void;
};

export function MillefeuilleColumn({ answer, x, active, scale = 1, onHover }: Props) {
  const ref = useRef<Group>(null);
  const { density, urbanity, intimacy, emotion } = answer.answers;
  const z = (intimacy.value - 3) * 0.28;
  const thickness = 0.12 + density.value * 0.027;
  const geometric = urbanity.value >= 4;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.38 + x) * 0.08;
    const targetScale = (active ? 1.07 : 1) * scale;
    ref.current.scale.x += (targetScale - ref.current.scale.x) * 0.08;
    ref.current.scale.y += (targetScale - ref.current.scale.y) * 0.08;
    ref.current.scale.z += (targetScale - ref.current.scale.z) * 0.08;
  });

  return (
    <group
      ref={ref}
      position={[x, 0, z]}
      scale={[scale, scale, scale]}
      onPointerEnter={(event) => { event.stopPropagation(); document.body.style.cursor = "pointer"; onHover(answer); }}
      onPointerLeave={() => { document.body.style.cursor = "default"; onHover(null); }}
    >
      {LAYER_META.map((layer, index) => (
        <LayerDisk
          key={layer.key}
          index={index}
          phase={x * 0.7}
          thickness={index === 4 ? thickness * 1.35 : thickness}
          geometric={geometric || (urbanity.value === 3 && index % 2 === 0)}
          color={index === 3 ? (EMOTION_COLORS[emotion] ?? layer.base) : layer.base}
        />
      ))}
    </group>
  );
}
