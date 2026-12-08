import React, { useState } from "react";
import { Material } from "../data";
import { Tone } from "../constants";
import { cx, fmtNum } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { Badge, CardHeader, ProgressBar } from "../shared/ui";
import { SearchIcon } from "../shared/icons";

/** Stock vs. norm → % filled plus the colour and label to show. */
function stockLevel(m: Material): { pct: number; tone: Tone; color: string; label: string } {
  const pct = m.norm > 0 ? Math.min(100, Math.round((m.qty / m.norm) * 100)) : 0;
  if (m.qty === 0) return { pct, tone: "red", color: "var(--red)", label: "Нет" };
  if (pct < 15) return { pct, tone: "red", color: "var(--red)", label: "Критично" };
  if (pct < 35) return { pct, tone: "orange", color: "var(--orange)", label: "Мало" };
  return { pct, tone: "green", color: "var(--green)", label: "В норме" };
}

export default function MaterialsTable({ materials, openDialog }: { materials: Material[]; openDialog: OpenDialog }) {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const visible = materials.filter((m) => (category === "all" || m.cat === category) && (!query || m.name.toLowerCase().includes(query)));
  const categories = ["all", ...new Set(materials.map((m) => m.cat))];

  return (
    <div className="card">
      <CardHeader title="Остатки материалов" sub={category === "all" ? "Все категории" : category}>
        <label className="search-box">
          <SearchIcon />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск..." />
        </label>
        {category !== "all" && <button className="btn-sm btn-xs" onClick={() => setCategory("all")}>✕ Все</button>}
        <button className="btn-sm btn-xs btn-primary" onClick={() => openDialog({ kind: "material" })}>＋ Новый товар</button>
        <button className="btn-sm btn-xs" onClick={() => openDialog({ kind: "stock", type: "in" })}>↑ Приход</button>
        <button className="btn-sm btn-xs btn-primary" onClick={() => openDialog({ kind: "stock", type: "out" })}>↓ Списать</button>
      </CardHeader>

      <div className="sk-cat-tabs">
        {categories.map((c) => (
          <button key={c} className={cx("sk-cat-tab", category === c && "active")} onClick={() => setCategory(c)}>
            {c === "all" ? "Все" : c}
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table className="sk-mat-table">
          <thead>
            <tr><th>Материал</th><th>Остаток</th><th>Норма</th><th>Цена/ед.</th><th>Статус</th><th /></tr>
          </thead>
          <tbody>
            {!visible.length && (
              <tr><td colSpan={6} className="fi-empty">Ничего не найдено</td></tr>
            )}
            {visible.map((m) => {
              const level = stockLevel(m);
              return (
                <tr key={m.id}>
                  <td>
                    <div className="cell-title">{m.name}</div>
                    <div className="cell-sub">{m.cat} · {m.phase}</div>
                  </td>
                  <td className="sk-qty" style={{ color: level.color }}>{fmtNum(m.qty)} {m.unit}</td>
                  <td>
                    <div className="sk-level-caption">{fmtNum(m.qty)} / {fmtNum(m.norm)} {m.unit} · {level.pct}%</div>
                    <ProgressBar thin value={level.pct} color={level.color} />
                  </td>
                  <td className="sk-price">{fmtNum(m.price)} ₸</td>
                  <td><Badge tone={level.tone} className="sm">{level.label}</Badge></td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-sm icon-btn in" title="Приход" onClick={() => openDialog({ kind: "stock", type: "in", materialId: m.id })}>↑</button>
                      <button className="btn-sm icon-btn out" title="Списать" disabled={m.qty === 0} onClick={() => openDialog({ kind: "stock", type: "out", materialId: m.id })}>↓</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
