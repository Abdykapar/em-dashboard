"use client";

import React, { useState } from "react";
import { Floor, Phase } from "../data";
import FiDialog, { FormFooter } from "./FiDialog";
import { ColorDots, Field, PHASE_COLORS, SimpleSelect, fieldClass, num } from "./fields";

type PhaseInput = Omit<Phase, "id" | "floors">;

export function PhaseForm({ open, onClose, onSave, nextIndex }: { open: boolean; onClose: () => void; onSave: (p: PhaseInput) => void; nextIndex: number }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(PHASE_COLORS[0]);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [budget, setBudget] = useState("");
  const [desc, setDesc] = useState("");
  const [tried, setTried] = useState(false);

  const nameErr = tried && !name.trim() ? "Введите название фазы" : "";
  const dateErr = tried && start && end && end < start ? "Дата окончания раньше даты начала" : "";

  const save = () => {
    setTried(true);
    if (!name.trim() || (start && end && end < start)) return;
    // design: "Фаза 5 — Благоустройство" → name + subtitle
    const [n, ...rest] = name.split(/\s+[—-]\s+/);
    onSave({
      name: rest.length ? n.trim() : `Фаза ${nextIndex}`,
      subtitle: rest.length ? rest.join(" — ").trim() : name.trim(),
      color,
      budget: num(budget),
      description: desc.trim() || undefined,
      dateStart: start || undefined,
      dateEnd: end || undefined,
    });
  };

  return (
    <FiDialog
      open={open}
      onClose={onClose}
      title="Новая фаза"
      subtitle="Этап проекта: подготовка, строительство, отделка…"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Добавить фазу" />}
    >
      <div className="form-row">
        <Field label="Название фазы" required error={nameErr} hint={`Например: «Фаза ${nextIndex} — Благоустройство» или просто «Благоустройство»`}>
          <input autoFocus className={fieldClass("form-input", nameErr)} value={name} onChange={(e) => setName(e.target.value)} placeholder={`Фаза ${nextIndex} — Благоустройство`} />
        </Field>
      </div>
      <div className="form-row">
        <Field label="Цвет фазы">
          <ColorDots colors={PHASE_COLORS} value={color} onChange={setColor} />
        </Field>
      </div>
      <div className="form-row cols3">
        <Field label="Дата начала">
          <input className="form-input" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </Field>
        <Field label="Дата окончания" error={dateErr}>
          <input className={fieldClass("form-input", dateErr)} type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        </Field>
        <Field label="Бюджет, млн ₸">
          <input className="form-input" type="number" min={0} value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="0" />
        </Field>
      </div>
      <Field label="Описание / Цель фазы">
        <textarea className="form-textarea" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Что планируется сделать в этой фазе..." />
      </Field>
    </FiDialog>
  );
}

const FLOOR_ICONS: [string, string][] = [
  ["🏢", "Этаж"], ["🏗", "Стройка"], ["🧱", "Кладка"], ["🪟", "Окна"], ["🏠", "Кровля"],
  ["🔧", "Техника"], ["🪜", "Лестница"], ["🏦", "Цоколь"], ["⚡", "Электрика"], ["💧", "Сантехника"],
].map(([icon, label]) => [icon, `${icon} ${label}`]);

type FloorInput = Omit<Floor, "id" | "tasks">;

export function FloorForm({ open, onClose, onSave, phases, phaseId: initialPhase }: {
  open: boolean; onClose: () => void; onSave: (phaseId: string, f: FloorInput) => void; phases: Phase[]; phaseId?: string | null;
}) {
  const [phaseId, setPhaseId] = useState(initialPhase || "");
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🏢");
  const [budget, setBudget] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const phaseErr = tried && !phaseId ? "Выберите фазу" : "";
  const nameErr = tried && !name.trim() ? "Введите название" : "";

  const save = () => {
    setTried(true);
    if (!phaseId || !name.trim()) return;
    onSave(phaseId, { name: name.trim(), icon, budgetPlan: num(budget) || undefined, note: note.trim() || undefined });
  };

  return (
    <FiDialog
      open={open}
      onClose={onClose}
      title="Новый этаж / зона"
      subtitle="Добавьте этаж, секцию или зону внутри фазы"
      footer={<FormFooter onCancel={onClose} onSubmit={save} submitLabel="Добавить этаж" />}
    >
      <div className="form-row">
        <Field label="Фаза" required error={phaseErr}>
          <select className={fieldClass("form-select", phaseErr)} value={phaseId} onChange={(e) => setPhaseId(e.target.value)}>
            <option value="">— Выберите фазу —</option>
            {phases.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.subtitle}</option>)}
          </select>
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Название" required error={nameErr}>
          <input autoFocus className={fieldClass("form-input", nameErr)} value={name} onChange={(e) => setName(e.target.value)} placeholder="1-й этаж, Цоколь, Кровля..." />
        </Field>
        <Field label="Иконка">
          <SimpleSelect value={icon} onChange={setIcon} options={FLOOR_ICONS} />
        </Field>
      </div>
      <div className="form-row">
        <Field label="Плановый бюджет, ₸">
          <input className="form-input" type="number" min={0} value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="0" />
        </Field>
      </div>
      <Field label="Описание / Заметка">
        <textarea className="form-textarea" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Необязательно..." />
      </Field>
    </FiDialog>
  );
}
