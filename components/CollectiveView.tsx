"use client";

import { useMemo } from "react";
import type { MacaronId, SurveyAnswer } from "@/types/survey";
import type { MacaronFilterValue } from "./MacaronFilter";
import { aggregateAllMacarons } from "@/lib/aggregateAnswers";
import { VisualizationScene } from "./VisualizationScene";
import { CollectiveSummaryPanel } from "./CollectiveSummaryPanel";
import { LAYER_META } from "@/lib/visualizationMapping";

export function CollectiveView({ answers, filter, selectedMacaron, onMacaronSelect, onAnswerSelect }: {
  answers: SurveyAnswer[];
  filter: MacaronFilterValue;
  selectedMacaron: MacaronId;
  onMacaronSelect: (id: MacaronId) => void;
  onAnswerSelect: (answer: SurveyAnswer) => void;
}) {
  const aggregates = useMemo(() => aggregateAllMacarons(answers), [answers]);
  const summary = aggregates.find((item) => item.macaronId === (filter === "ALL" ? selectedMacaron : filter)) ?? aggregates[0];

  return (
    <section className="collectiveLayout">
      <div className="collectiveCanvas">
        <div className="sceneCorner topLeft">AVERAGE PERSONA + INDIVIDUAL DIFFERENCES</div>
        <div className="sceneCorner topRight">DRAG TO ORBIT · SCROLL TO ZOOM</div>
        <VisualizationScene answers={answers} filter={filter} selectedMacaron={summary.macaronId} onMacaronSelect={onMacaronSelect} onAnswerSelect={onAnswerSelect} />
        <div className="sceneLegend">{LAYER_META.map((layer) => <span key={layer.key}><i style={{ background: layer.base }} />{layer.name}</span>)}</div>
      </div>
      <CollectiveSummaryPanel aggregate={summary} />
    </section>
  );
}
