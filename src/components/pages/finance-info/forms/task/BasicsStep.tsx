import React from "react";
import { Phase, TaskStatus, TeamMember } from "../../data";
import { cx, tint } from "../../utils";
import { Field, SimpleSelect, fieldClass } from "../fields";
import { CATEGORIES, PRIORITIES, STATUS_OPTIONS } from "./options";
import { SetDraftField, TaskDraft } from "./model";

interface Props {
  draft: TaskDraft;
  set: SetDraftField;
  error: (key: string) => string;
  phases: Phase[];
  team: TeamMember[];
  onAddMember: () => void;
}

/** Step 1: name, place in the structure, category, priority, status, assignee. */
export default function BasicsStep({ draft, set, error, phases, team, onAddMember }: Props) {
  const phase = phases.find((p) => p.id === draft.phaseId);

  return (
    <>
      <div className="form-row">
        <Field label="Название задачи" required error={error("name")}>
          <input
            autoFocus
            className={fieldClass("form-input", error("name"))}
            value={draft.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Например: Закупка арматуры 14мм — секция А"
          />
        </Field>
      </div>

      <div className="form-row cols2">
        <Field label="Фаза проекта" required error={error("phase")}>
          <select
            className={fieldClass("form-select", error("phase"))}
            value={draft.phaseId}
            onChange={(e) => {
              set("phaseId", e.target.value);
              set("floorId", "");
            }}
          >
            <option value="">— Выберите фазу —</option>
            {phases.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.subtitle}</option>)}
          </select>
        </Field>
        <Field label="Этаж / Зона" required error={error("floor")}>
          <select className={fieldClass("form-select", error("floor"))} value={draft.floorId} disabled={!phase} onChange={(e) => set("floorId", e.target.value)}>
            <option value="">{phase ? "— Выберите этаж —" : "— Сначала выберите фазу —"}</option>
            {phase?.floors.map((f) => <option key={f.id} value={f.id}>{f.icon} {f.name}</option>)}
          </select>
        </Field>
      </div>

      <div className="form-row">
        <Field label="Категория" required error={error("category")}>
          <div className="cat-cards">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                key={c.id}
                className={cx("cat-card-btn", draft.category === c.id && "selected")}
                style={{ ["--sel" as string]: c.c }}
                onClick={() => set("category", c.id)}
              >
                <span className="ccb-icon" style={{ background: tint(c.c, 14) }}>{c.ico}</span>
                <span className="ccb-label">{c.label}</span>
              </button>
            ))}
          </div>
        </Field>
      </div>

      <div className="form-row cols2">
        <Field label="Приоритет">
          <div className="priority-btns">
            {PRIORITIES.map((p) => (
              <button type="button" key={p.id} className={cx("prio-btn", p.id, draft.priority === p.id && "sel")} onClick={() => set("priority", p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Начальный статус">
          <SimpleSelect value={draft.status} onChange={(v) => set("status", v as TaskStatus)} options={STATUS_OPTIONS} />
        </Field>
      </div>

      <div className="form-row">
        <Field label="Описание задачи">
          <textarea
            className="form-textarea"
            value={draft.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Подробное описание: объём работ, спецификации, особые требования..."
          />
        </Field>
      </div>

      <Field label="Ответственный">
        <div className="assignee-grid">
          {team.map((m) => (
            <div key={m.id} className={cx("assignee-chip", draft.assignee === m.ava && "selected")} onClick={() => set("assignee", draft.assignee === m.ava ? "" : m.ava)}>
              <div className="a-ava" style={{ background: m.color }}>{m.ava}</div>
              <span>{m.type === "contractor" ? "🔧 " : ""}{m.name}</span>
            </div>
          ))}
          <div className="team-add-chip" onClick={onAddMember}>＋ Новый</div>
        </div>
      </Field>
    </>
  );
}
