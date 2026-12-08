import React from "react";
import { Legend, Segmented } from "../../shared/ui";
import { Zoom } from "./scale";

const ZOOMS: [Zoom, string][] = [["fit", "Месяцы"], ["week", "Недели"], ["day", "Дни"]];

const LEGEND = [
  { color: "var(--green)", label: "Готово" },
  { color: "var(--blue)", label: "В работе" },
  { color: "var(--track-strong)", label: "Ожидание" },
];

export default function GanttControls({ zoom, onZoom, onToday }: { zoom: Zoom; onZoom: (z: Zoom) => void; onToday: () => void }) {
  return (
    <div className="gantt-controls">
      <Segmented options={ZOOMS} value={zoom} onChange={onZoom} />
      <button className="gantt-today-btn" onClick={onToday}>◎ К сегодня</button>
      <Legend items={LEGEND}>
        <span>💰 деньги</span>
        <span>🚚 товар</span>
      </Legend>
    </div>
  );
}
