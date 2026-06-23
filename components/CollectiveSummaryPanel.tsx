import type { CollectiveAggregate } from "@/lib/aggregateAnswers";
import { EMOTION_COLORS } from "@/lib/visualizationMapping";

export function CollectiveSummaryPanel({ aggregate }: { aggregate: CollectiveAggregate }) {
  return (
    <aside className="collectiveSummary">
      <div className="summaryEyebrow"><span>COLLECTIVE PERSONA</span><i>{aggregate.count} RESPONSES</i></div>
      <h2>{aggregate.macaronId}</h2>
      <div className="personaTags">
        <span style={{ "--tag-color": EMOTION_COLORS[aggregate.emotion] } as React.CSSProperties}><i />{aggregate.emotion}</span>
        <span>{aggregate.place}</span><span>{aggregate.timeOfDay}</span>
      </div>
      <dl className="collectiveStats">
        <div><dt>最多感情</dt><dd>{aggregate.emotion}</dd></div>
        <div><dt>最多場所</dt><dd>{aggregate.place}</dd></div>
        <div><dt>最多時間</dt><dd>{aggregate.timeOfDay}</dd></div>
        <div><dt>最多温度</dt><dd>{aggregate.temperature}</dd></div>
      </dl>
      <div className="averageScales">
        {(["density", "urbanity", "intimacy"] as const).map((key) => (
          <div key={key}>
            <span>{key === "density" ? "平均密度" : key === "urbanity" ? "平均都市性" : "平均距離感"}<b>{aggregate[key].toFixed(1)}</b></span>
            <i><em style={{ width: `${(aggregate[key] / 5) * 100}%` }} /></i>
          </div>
        ))}
      </div>
      <section className="representativeWords">
        <span>記憶の断片</span>
        <ul>{aggregate.memoryTexts.map((text) => <li key={text}>{text}</li>)}</ul>
      </section>
      <section className="representativeWords scentNames">
        <span>香りの名前</span>
        <div>{aggregate.scentNames.map((text) => <i key={text}>{text}</i>)}</div>
      </section>
    </aside>
  );
}
