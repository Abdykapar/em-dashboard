"use client";

import React, { useState } from "react";
import { Phase, Task, TeamMember } from "../../data";
import { cx } from "../../utils";
import FiDialog from "../FiDialog";
import { STEPS } from "./options";
import { SetDraftField, describeDraft, draftToTask, initialDraft, validateDraft } from "./model";
import BasicsStep from "./BasicsStep";
import BudgetStep from "./BudgetStep";
import ScheduleStep from "./ScheduleStep";
import ReviewStep from "./ReviewStep";

interface Props {
  open: boolean;
  onClose: () => void;
  phases: Phase[];
  team: TeamMember[];
  phaseId?: string | null;
  floorId?: string | null;
  onSave: (phaseId: string, floorId: string, task: Task) => void;
  onAddMember: (onCreated: (m: TeamMember) => void) => void;
}

const LAST_STEP = STEPS.length - 1;
const REQUIRED_STEPS = [0, 2];

/** Four-step "new task" wizard: basics → budget → schedule → review. */
export default function TaskWizard({ open, onClose, phases, team, phaseId, floorId, onSave, onAddMember }: Props) {
  const [draft, setDraft] = useState(() => initialDraft(phaseId, floorId));
  const [step, setStep] = useState(0);
  const [maxVisited, setMaxVisited] = useState(0);
  // errors are shown only after the user tried to leave a step
  const [tried, setTried] = useState<boolean[]>(STEPS.map(() => false));

  const set: SetDraftField = (key, value) => setDraft((d) => ({ ...d, [key]: value }));
  const info = describeDraft(draft, phases, team);
  const errors = validateDraft(draft, info);
  const stepValid = (i: number) => Object.values(errors[i]).every((e) => !e);
  const errorsOf = (i: number) => (key: string) => (tried[i] ? errors[i][key] : "");

  /** Moving forward requires every earlier step to be valid; stops at the first invalid one. */
  const goTo = (target: number) => {
    for (let i = 0; i < target; i++) {
      if (!stepValid(i)) {
        setTried((t) => t.map((v, j) => (j === i ? true : v)));
        setStep(i);
        return;
      }
    }
    setStep(target);
    setMaxVisited((m) => Math.max(m, target));
  };

  const save = () => {
    if (!STEPS.slice(0, LAST_STEP).every((_, i) => stepValid(i))) return goTo(LAST_STEP);
    onSave(draft.phaseId, draft.floorId, draftToTask(draft, info));
  };

  const stepsBar = (
    <div className="modal-steps">
      {STEPS.map((label, i) => (
        <button
          type="button"
          key={label}
          className={cx("modal-step", i === step ? "active" : (i < step || (i <= maxVisited && stepValid(i))) && "done")}
          onClick={() => (i <= maxVisited || i === step + 1 ? goTo(i) : undefined)}
        >
          <span className="step-num">{i < step ? "✓" : i + 1}</span>
          {label}
        </button>
      ))}
    </div>
  );

  const footer = (
    <>
      <div className="modal-foot-group">
        <button className="btn-ghost" onClick={onClose}>Отмена</button>
        {step > 0 && <button className="btn-ghost" onClick={() => setStep(step - 1)}>← Назад</button>}
      </div>
      {step < LAST_STEP ? (
        <button className="btn-next" onClick={() => goTo(step + 1)}>Далее →</button>
      ) : (
        <button className="btn-save" onClick={save}>✓ Создать задачу</button>
      )}
    </>
  );

  const { phase, floor } = info;
  const subtitle = phase ? `${phase.name} — ${phase.subtitle}${floor ? " · " + floor.name : ""}` : "Добавление задачи в график";

  return (
    <FiDialog open={open} onClose={onClose} title="Новая задача" subtitle={subtitle} width={680} steps={stepsBar} footer={footer}>
      {step === 0 && (
        <BasicsStep
          draft={draft}
          set={set}
          error={errorsOf(0)}
          phases={phases}
          team={team}
          onAddMember={() => onAddMember((m) => set("assignee", m.ava))}
        />
      )}
      {step === 1 && <BudgetStep draft={draft} set={set} info={info} />}
      {step === 2 && <ScheduleStep draft={draft} set={set} info={info} error={errorsOf(2)} />}
      {step === 3 && (
        <ReviewStep draft={draft} info={info} missingSteps={REQUIRED_STEPS.filter((i) => !stepValid(i)).map((i) => STEPS[i])} />
      )}
    </FiDialog>
  );
}
