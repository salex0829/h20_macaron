"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useState } from "react";
import type { MacaronId, SurveyAnswer } from "@/types/survey";
import type { MacaronFilterValue } from "./MacaronFilter";
import { aggregateAllMacarons } from "@/lib/aggregateAnswers";
import { CollectivePersonaColumn } from "./CollectivePersonaColumn";

export function VisualizationScene({ answers, filter, selectedMacaron, onMacaronSelect, onAnswerSelect }: {
  answers: SurveyAnswer[];
  filter: MacaronFilterValue;
  selectedMacaron: MacaronId;
  onMacaronSelect: (id: MacaronId) => void;
  onAnswerSelect: (answer: SurveyAnswer) => void;
}) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const sync = () => setCompact(media.matches);
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const allAggregates = useMemo(() => aggregateAllMacarons(answers), [answers]);
  const aggregates = filter === "ALL" ? allAggregates : allAggregates.filter((item) => item.macaronId === filter);
  const single = aggregates.length === 1;
  const positions = single ? [0] : compact ? [-1.62, 0, 1.62] : [-3.55, 0, 3.55];
  const columnScale = single ? (compact ? 0.55 : 0.72) : compact ? 0.31 : 0.46;

  return (
    <Canvas shadows dpr={[1, 1.7]} camera={{ position: [0, 2.4, 10.8], fov: 43 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[4, 8, 7]} intensity={2.4} color="#fff7e7" castShadow />
      <pointLight position={[-5, 2, 3]} intensity={6} distance={12} color="#efb3ca" />
      <pointLight position={[5, 1, 2]} intensity={6} distance={12} color="#a7d9d1" />
      <Suspense fallback={null}>
        {aggregates.map((aggregate, index) => <CollectivePersonaColumn key={aggregate.macaronId} aggregate={aggregate} position={[positions[index], 0, (aggregate.intimacy - 3) * 0.12]} scale={columnScale} active={selectedMacaron === aggregate.macaronId} onPersonaSelect={() => onMacaronSelect(aggregate.macaronId)} onAnswerSelect={onAnswerSelect} />)}
        <ContactShadows position={[0, -2.2, 0]} opacity={0.16} scale={13} blur={2.8} far={7} color="#8f8290" />
      </Suspense>
      <OrbitControls enablePan={false} minDistance={6.8} maxDistance={15} minPolarAngle={Math.PI / 3.4} maxPolarAngle={Math.PI / 1.75} />
    </Canvas>
  );
}
