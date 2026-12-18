"use client";

import React, { useState } from "react";
import { Delivery, DeliveryInput, Material, OperationInput, TeamMember } from "../data";
import { DELIVERY_STATUS } from "../constants";
import { fmtNum, isoToday, parseIso } from "../utils";
import FiDialog, { FormFooter } from "./FiDialog";
import { Field, SimpleSelect, fieldClass, num } from "./fields";

const ZONES = ["Общий", "Цоколь", "1-й этаж", "2-й этаж", "3-й этаж", "Кровля"];
const ZONE_OPTIONS = ZONES.map((z) => [z, z === "Общий" ? "— Общий —" : z] as const);
const DELIVERY_STATUS_OPTIONS = (["expect", "transit", "done", "delay"] as const).map((s) => [s, DELIVERY_STATUS[s]] as const);
const UNITS = ["шт", "м", "м²", "м³", "кг", "т", "мешок", "рулон", "л", "упак"];
const PRESET_CATS = ["🪨 Бетон", "🔩 Металл", "🏗 Кровля", "🧱 Кладка", "⚡ Электрика", "🚰 Сантехника", "🎨 Отделка", "🔧 Инструмент", "📦 Прочее"];

const materialOptions = (list: Material[]) => list.map((m) => [m.id, `${m.name} (${fmtNum(m.qty)} ${m.unit})`] as const);
/** Supplier name unless it is the "—" placeholder. */
const knownSupplier = (m?: Material) => (m?.supplier && m.supplier !== "—" ? m.supplier : "");

// ── New material ──
export function MaterialForm({ open, onClose, materials, onSave }: {
  open: boolean; onClose: () => void; materials: Material[]; onSave: (m: Omit<Material, "id">) => void;
}) {
  const cats = [...new Set([...materials.map((m) => m.cat), ...PRESET_CATS])];
  const [name, setName] = useState("");
  const [cat, setCat] = useState(cats[0]);
  const [newCat, setNewCat] = useState("");
  const [unit, setUnit] = useState(UNITS[0]);
  const [qty, setQty] = useState("");
  const [norm, setNorm] = useState("");
  const [price, setPrice] = useState("");
  const [phase, setPhase] = useState(ZONES[0]);
  const [supplier, setSupplier] = useState("");
  const [tried, setTried] = useState(false);

  const dup = materials.some((m) => m.name.toLowerCase() === name.trim().toLowerCase());
  const nameErr = !tried ? "" : !name.trim() ? "Введите название товара" : dup ? "Такой товар уже есть" : "";
  const normErr = tried && num(norm) <= 0 ? "Укажите норму — сколько нужно всего" : "";
  const catErr = tried && cat === "__new" && !newCat.trim() ? "Введите название категории" : "";

  const save = () => {
    setTried(true);
    if (!name.trim() || dup || num(norm) <= 0 || (cat === "__new" && !newCat.trim())) return;
    onSave({
      name: name.trim(),
      cat: cat === "__new" ? "📦 " + newCat.trim() : cat,
      unit,
      qty: num(qty),
      norm: num(norm),
      price: num(price),
      phase,
      supplier: supplier.trim() || "—",
    });
  };

  return (
    <FiDialog open={open} onClose={onClose} title="Новый товар" subtitle="Добавить материал в список склада"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Добавить товар" />}>
      <div className="form-row">
        <Field label="Название" required error={nameErr}>
          <input autoFocus className={fieldClass("form-input", nameErr)} value={name} onChange={(e) => setName(e.target.value)} placeholder="Например: Арматура А400 12 мм" />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Категория" required error={catErr}>
          <select className="form-select" value={cat} onChange={(e) => setCat(e.target.value)}>
            {cats.map((c) => <option key={c}>{c}</option>)}
            <option value="__new">＋ Новая категория…</option>
          </select>
          {cat === "__new" && <input className={fieldClass("form-input", catErr)} value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="Название новой категории" />}
        </Field>
        <Field label="Единица" required>
          <SimpleSelect value={unit} onChange={setUnit} options={UNITS} />
        </Field>
      </div>
      <div className="form-row cols3">
        <Field label="Сейчас на складе">
          <input className="form-input" type="number" min={0} step="any" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" />
        </Field>
        <Field label="Норма (нужно всего)" required error={normErr}>
          <input className={fieldClass("form-input", normErr)} type="number" min={0} step="any" value={norm} onChange={(e) => setNorm(e.target.value)} placeholder="0" />
        </Field>
        <Field label="Цена за ед., ₸">
          <input className="form-input" type="number" min={0} step="any" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0" />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Этаж / Зона">
          <SimpleSelect value={phase} onChange={setPhase} options={ZONE_OPTIONS} />
        </Field>
        <Field label="Поставщик">
          <input className="form-input" value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder="ТОО «Название»" />
        </Field>
      </div>
    </FiDialog>
  );
}

// ── Stock in / out ──
export function StockOpForm({ open, onClose, type, materialId, materials, team, onSave }: {
  open: boolean; onClose: () => void; type: "in" | "out"; materialId?: string; materials: Material[]; team: TeamMember[];
  /** resolves to an error message to show, or null */
  onSave: (op: OperationInput) => Promise<string | null | undefined>;
}) {
  const staff = team.filter((m) => m.type === "staff");
  const staffOptions = [["", "— Не указан —"] as const, ...staff.map((s) => [s.id, s.name] as const)];
  const [mat, setMat] = useState(materialId || materials[0]?.id || "");
  const [qty, setQty] = useState("");
  const [date, setDate] = useState(isoToday());
  const [who, setWho] = useState(staff[0]?.id || "");
  const [zone, setZone] = useState(ZONES[0]);
  const [supplier, setSupplier] = useState("");
  const [comment, setComment] = useState("");
  const [tried, setTried] = useState(false);
  const [saveErr, setSaveErr] = useState("");

  const isIn = type === "in";
  const m = materials.find((x) => x.id === mat);
  const qtyErr = !tried ? "" : num(qty) <= 0 ? "Укажите количество" : !isIn && m && num(qty) > m.qty ? `Недостаточно на складе: ${fmtNum(m.qty)} ${m.unit}` : "";

  const save = async () => {
    setTried(true);
    if (!mat || num(qty) <= 0 || (!isIn && m && num(qty) > m.qty)) return;
    const err = await onSave({
      type,
      mat,
      qty: num(qty),
      performedBy: who || undefined,
      phase: zone,
      day: date,
      supplier: isIn ? supplier.trim() || undefined : undefined,
      comment: comment.trim() || undefined,
    });
    if (err) setSaveErr(err);
  };

  return (
    <FiDialog open={open} onClose={onClose} title={isIn ? "Приход материала" : "Списание материала"} subtitle={isIn ? "Поступление на склад" : "Расход со склада"}
      footer={<FormFooter onCancel={onClose} onSubmit={save} variant={isIn ? "save" : "red"} submitLabel={isIn ? "↑ Оприходовать" : "↓ Списать"} />}>
      <div className="form-row">
        <Field label="Материал" required>
          <SimpleSelect value={mat} onChange={setMat} options={materialOptions(materials)} />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label={`Количество${m ? ", " + m.unit : ""}`} required error={qtyErr || saveErr}>
          <input autoFocus className={fieldClass("form-input", qtyErr || saveErr)} type="number" min={0} step="any" value={qty} onChange={(e) => { setQty(e.target.value); setSaveErr(""); }} placeholder="0" />
        </Field>
        <Field label="Дата">
          <input className="form-input" type="date" value={date} max={isoToday()} onChange={(e) => setDate(e.target.value)} />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Ответственный">
          <SimpleSelect value={who} onChange={setWho} options={staffOptions} />
        </Field>
        <Field label="Этаж / Зона">
          <SimpleSelect value={zone} onChange={setZone} options={ZONE_OPTIONS} />
        </Field>
      </div>
      {isIn && (
        <div className="form-row">
          <Field label="Поставщик">
            <input className="form-input" value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder={knownSupplier(m) || "ТОО «Название»"} />
          </Field>
        </div>
      )}
      <Field label="Комментарий">
        <input className="form-input" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Необязательно..." />
      </Field>
    </FiDialog>
  );
}

// ── Delivery ──
export function DeliveryForm({ open, onClose, materialId, materials, onSave }: {
  open: boolean; onClose: () => void; materialId?: string; materials: Material[]; onSave: (d: DeliveryInput) => void;
}) {
  const [mat, setMat] = useState(materialId || materials[0]?.id || "");
  const m = materials.find((x) => x.id === mat);
  const [qty, setQty] = useState(m ? String(Math.max(m.norm - m.qty, 0) || "") : "");
  const [supplier, setSupplier] = useState(knownSupplier(m));
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<Delivery["status"]>("expect");
  const [tried, setTried] = useState(false);

  const qtyErr = tried && num(qty) <= 0 ? "Укажите количество" : "";
  const dateErr = tried && !date ? "Укажите плановую дату" : "";

  const pick = (id: string) => {
    setMat(id);
    const x = materials.find((y) => y.id === id);
    if (x) {
      setQty(String(Math.max(x.norm - x.qty, 0) || ""));
      setSupplier(knownSupplier(x));
    }
  };

  const save = () => {
    setTried(true);
    const d = parseIso(date);
    if (!m || num(qty) <= 0 || !d) return;
    onSave({ mat, qty: num(qty), unit: m.unit, supplier: supplier.trim() || "Поставщик", datePlan: d, status });
  };

  return (
    <FiDialog open={open} onClose={onClose} title="Новая поставка" subtitle="Ожидаемое поступление"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Добавить" />}>
      <div className="form-row">
        <Field label="Материал" required hint={m ? `На складе ${fmtNum(m.qty)} из нормы ${fmtNum(m.norm)} ${m.unit}` : undefined}>
          <SimpleSelect value={mat} onChange={pick} options={materialOptions(materials)} />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label={`Количество${m ? ", " + m.unit : ""}`} required error={qtyErr}>
          <input autoFocus className={fieldClass("form-input", qtyErr)} type="number" min={0} step="any" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" />
        </Field>
        <Field label="Поставщик">
          <input className="form-input" value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder="ТОО «...»" />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Плановая дата" required error={dateErr}>
          <input className={fieldClass("form-input", dateErr)} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label="Статус" hint={status === "done" ? "Количество сразу добавится на склад" : undefined}>
          <SimpleSelect value={status} onChange={(v) => setStatus(v as Delivery["status"])} options={DELIVERY_STATUS_OPTIONS} />
        </Field>
      </div>
    </FiDialog>
  );
}
