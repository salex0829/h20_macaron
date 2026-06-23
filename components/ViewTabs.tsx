export type VisualView = "collective" | "map" | "words";

const TABS: Array<{ id: VisualView; label: string; sub: string }> = [
  { id: "collective", label: "Collective View", sub: "印象を見る" },
  { id: "map", label: "Map View", sub: "分布を比較する" },
  { id: "words", label: "Words View", sub: "言葉を読む" },
];

export function ViewTabs({ value, onChange }: { value: VisualView; onChange: (view: VisualView) => void }) {
  return (
    <nav className="viewTabs" aria-label="表示方法">
      {TABS.map((tab, index) => (
        <button key={tab.id} className={value === tab.id ? "active" : ""} onClick={() => onChange(tab.id)}>
          <i>0{index + 1}</i><span><b>{tab.label}</b><small>{tab.sub}</small></span>
        </button>
      ))}
    </nav>
  );
}
