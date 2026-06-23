import type { MacaronId } from "@/types/survey";
import { MACARONS } from "@/lib/macarons";

export type MacaronFilterValue = "ALL" | MacaronId;

export function MacaronFilter({ value, onChange }: { value: MacaronFilterValue; onChange: (value: MacaronFilterValue) => void }) {
  return (
    <div className="macaronFilter" aria-label="マカロンフィルター">
      <span>FILTER</span>
      <button className={value === "ALL" ? "active" : ""} onClick={() => onChange("ALL")}>ALL</button>
      {MACARONS.map((macaron) => <button key={macaron.id} className={value === macaron.id ? "active" : ""} onClick={() => onChange(macaron.id)}>{macaron.shortName}</button>)}
    </div>
  );
}
