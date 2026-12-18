import React, { useState } from "react";
import { Material } from "../data";
import { Tone } from "../constants";
import { cx, fmtNum } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { CardHeader, ProgressBar } from "../shared/ui";
import { ArrowDownIcon, ArrowUpIcon, BoxIcon, PlusIcon, SearchIcon } from "../shared/icons";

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
      <CardHeader icon={<BoxIcon />} title="Остатки материалов" sub={category === "all" ? "Все категории" : category}>
        <label className="search-box">
          <SearchIcon />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск..." />
        </label>
        <button className="btn-sm" onClick={() => openDialog({ kind: "stock", type: "in" })}><ArrowUpIcon /> Приход</button>
        <button className="btn-sm" onClick={() => openDialog({ kind: "stock", type: "out" })}><ArrowDownIcon /> Списать</button>
        <button className="btn-sm btn-primary" onClick={() => openDialog({ kind: "material" })}><PlusIcon size={14} /> Товар</button>
      </CardHeader>

      <div className="tt-tabs">
        {categories.map((c) => (
          <button key={c} className={cx(category === c && "active")} onClick={() => setCategory(c)}>
            {c === "all" ? "Все" : c}
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table className="tt-table sk-mat-table">
          <thead>
            <tr><th>Материал</th><th>Остаток</th><th>Норма</th><th>Цена/ед.</th><th>Статус</th><th /></tr>
          </thead>
          <tbody>
            {!visible.length && (
              <tr className="empty"><td colSpan={6} className="fi-empty">Ничего не найдено</td></tr>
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
                  <td><span className={"tt-status tone-" + level.tone}>{level.label}</span></td>
                  <td>
                    <div className="row-actions">
                      <button className="st-icon-btn in" title="Приход" onClick={() => openDialog({ kind: "stock", type: "in", materialId: m.id })}><ArrowUpIcon /></button>
                      <button className="st-icon-btn danger" title="Списать" disabled={m.qty === 0} onClick={() => openDialog({ kind: "stock", type: "out", materialId: m.id })}><ArrowDownIcon /></button>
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
