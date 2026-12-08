import React from "react";
import { Field, SimpleSelect, fieldClass } from "../fields";
import { REMINDERS, SHIFTS, WORK_DAYS } from "./options";
import { DraftInfo, SetDraftField, TaskDraft } from "./model";

interface Props {
  draft: TaskDraft;
  set: SetDraftField;
  info: DraftInfo;
  error: (key: string) => string;
}

const fmtDate = (d: Date | null) => (d ? d.toLocaleDateString("ru") : "Не выбрано");

/** Step 3: dates, dependency and work schedule. */
export default function ScheduleStep({ draft, set, info, error }: Props) {
  const { phase, startDate, endDate, days } = info;
  // tasks of the same phase this one can depend on
  const siblings = phase ? [...new Set(phase.floors.flatMap((f) => f.tasks.map((t) => t.name)))] : [];

  return (
    <>
      <div className="form-row cols2">
        <Field label="Дата начала" required error={error("start")}>
          <input className={fieldClass("form-input", error("start"))} type="date" value={draft.start} onChange={(e) => set("start", e.target.value)} />
        </Field>
        <Field label="Дата окончания" required error={error("end")}>
          <input
            className={fieldClass("form-input", error("end"))}
            type="date"
            value={draft.end}
            min={draft.start || undefined}
            onChange={(e) => set("end", e.target.value)}
          />
        </Field>
      </div>

      <div className="review-card date-summary">
        <div>
          <div className="rc-title">Начало</div>
          <b>{fmtDate(startDate)}</b>
        </div>
        <span className="date-summary-days">{days !== null && days >= 0 ? `${days} дн.` : "— дней"}</span>
        <div className="end">
          <div className="rc-title">Окончание</div>
          <b>{fmtDate(endDate)}</b>
        </div>
      </div>

      <div className="form-row cols2">
        <Field label="Зависимость от задачи">
          <SimpleSelect value={draft.dependsOn} onChange={(v) => set("dependsOn", v)} options={[["", "— Нет зависимости —"], ...siblings]} />
        </Field>
        <Field label="Напоминание">
          <SimpleSelect value={draft.reminder} onChange={(v) => set("reminder", v)} options={REMINDERS} />
        </Field>
      </div>
      <div className="form-row cols2">
        <Field label="Рабочие дни">
          <SimpleSelect value={draft.workDays} onChange={(v) => set("workDays", v)} options={WORK_DAYS} />
        </Field>
        <Field label="Смены в день">
          <SimpleSelect value={draft.shifts} onChange={(v) => set("shifts", v)} options={SHIFTS} />
        </Field>
      </div>
    </>
  );
}
