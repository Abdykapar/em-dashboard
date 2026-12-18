import React, { useState } from "react";
import { enqueueSnackbar } from "notistack";
import { Task, TeamMember } from "../data";
import { TaskRange, allTasks, cx, findTask, fmtDotted, fmtNum, isStarted, taskStage } from "../utils";
import { FinanceInfoState } from "../hooks/useFinanceInfoState";
import { CheckCircleIcon, CoinIcon, PackageIcon, RulerIcon } from "../shared/icons";

interface Props {
  state: FinanceInfoState;
  dates: Map<Task, TaskRange>;
  selectedId: string | null;
  onClose: () => void;
}

/** Right column next to the chart: the selected task's workflow, otherwise the payments queue. */
export default function SidePanel({ state, dates, selectedId, onClose }: Props) {
  const found = findTask(state.phases, selectedId);
  return (
    <div className="card sp-card">
      {found ? <TaskWorkflow task={found.task} state={state} onClose={onClose} /> : <PaymentsPanel state={state} dates={dates} />}
    </div>
  );
}

export const amountOf = (t: Task) => fmtNum(t.plan || 0) + " ₸";

/** "Name (role)" of the task's assignee. */
export function assigneeLabel(t: Task, team: TeamMember[]) {
  const member = team.find((m) => m.ava === t.assignee || m.name === t.assigneeName);
  const name = member?.name ?? t.assigneeName;
  if (!name) return "Не назначен";
  return member?.role ? `${name} (${member.role})` : name;
}

/** Paid state with the date-based guess as fallback. */
export const isPaid = (t: Task, dates: Map<Task, TaskRange>) => taskStage(t, dates.get(t))?.payOk ?? !!t.paid;

function PaymentsPanel({ state, dates }: { state: FinanceInfoState; dates: Map<Task, TaskRange> }) {
  const [tab, setTab] = useState<"due" | "paid">("due");
  const tasks = allTasks(state.phases).filter((t) => (t.plan || 0) > 0 && dates.has(t));
  const list = tasks
    .filter((t) => isPaid(t, dates) === (tab === "paid"))
    .sort((a, b) => dates.get(a)!.start.getTime() - dates.get(b)!.start.getTime());

  const pay = (t: Task) => {
    state.updateTask(t.id, { paid: true });
    enqueueSnackbar(`Оплата «${t.name}» отмечена`, { variant: "success" });
  };
  const cancel = (t: Task) => {
    state.updateTask(t.id, { paid: false, delivered: false });
    enqueueSnackbar(`Оплата «${t.name}» отменена`, { variant: "info" });
  };

  return (
    <>
      <div className="sp-tabs">
        <button className={cx(tab === "due" && "active")} onClick={() => setTab("due")}>К оплате</button>
        <button className={cx(tab === "paid" && "active")} onClick={() => setTab("paid")}>Заплаченные</button>
      </div>
      <div className="sp-list">
        {list.map((t) => {
          const stage = taskStage(t, dates.get(t))!;
          return (
            <div key={t.id} className="sp-pay">
              <div className="sp-pay-top">
                <span className="sp-pay-name">{t.name}</span>
                <span className="sp-pay-amt">{amountOf(t)}</span>
              </div>
              <div className="sp-pay-meta">
                <span>{assigneeLabel(t, state.team)}</span>
                <span className={cx(tab === "due" && stage.payLate && "late")}>{fmtDotted(stage.pd)}</span>
              </div>
              {tab === "due" ? (
                <button className="sp-btn primary" onClick={() => pay(t)}>Оплатить</button>
              ) : (
                <button className="sp-btn danger" disabled={isStarted(t)} title={isStarted(t) ? "Работы уже начались" : undefined} onClick={() => cancel(t)}>
                  Отменить оплату
                </button>
              )}
            </div>
          );
        })}
        {!list.length && <div className="fi-empty">{tab === "due" ? "Всё оплачено" : "Оплат пока нет"}</div>}
      </div>
    </>
  );
}

interface Step {
  icon: React.ReactNode;
  title: string;
  done: boolean;
  /** button label in the done / pending state */
  doneLabel: string;
  label: string;
  enabled: boolean;
  action: () => void;
  /** the done step's button undoes it */
  undoable?: boolean;
}

/** money → materials → work start → work end, each step unlocks the next. */
function TaskWorkflow({ task, state, onClose }: { task: Task; state: FinanceInfoState; onClose: () => void }) {
  const paid = !!task.paid || isStarted(task);
  const delivered = !!task.delivered || isStarted(task);
  const started = isStarted(task);
  const finished = task.status === "done";
  const patch = (p: Partial<Task>, msg: string) => {
    state.updateTask(task.id, p);
    enqueueSnackbar(msg, { variant: "success" });
  };

  const steps: Step[] = [
    { icon: <CoinIcon />, title: "Оплата от бухгалтера", done: paid, doneLabel: "Получено", label: "Оплатить", enabled: !paid, action: () => patch({ paid: true }, "Оплата отмечена") },
    {
      icon: <PackageIcon />, title: "Материалы доставлены", done: delivered, doneLabel: "Отменить", label: "Подтвердить",
      enabled: paid && !started, undoable: true,
      action: () => patch({ delivered: !delivered }, delivered ? "Доставка отменена" : "Доставка подтверждена"),
    },
    {
      icon: <RulerIcon />, title: "Работа началась", done: started, doneLabel: "Начата", label: "Начать",
      enabled: delivered && !started, action: () => patch({ status: "prog", pct: Math.max(task.pct || 0, 1) }, "Работы начаты"),
    },
    {
      icon: <CheckCircleIcon />, title: "Работа завершена", done: finished, doneLabel: "Завершена", label: "Завершить",
      enabled: started && !finished, action: () => patch({ status: "done", pct: 100 }, "Работы завершены"),
    },
  ];

  return (
    <>
      <div className="sp-task-head">
        <div>
          <div className="sp-task-name">{task.name}</div>
          <div className="sp-task-amt">{amountOf(task)}</div>
        </div>
        <button className="sp-close" onClick={onClose} title="Закрыть">×</button>
      </div>
      <div className="sp-steps">
        {steps.map((s) => (
          <div key={s.title} className={cx("sp-step", s.done && "done")}>
            <span className="sp-step-icon">{s.icon}</span>
            <span className="sp-step-title">{s.title}</span>
            <button
              className={cx("sp-btn", s.done ? (s.undoable ? "outline" : "success") : "primary")}
              disabled={s.done ? !(s.undoable && s.enabled) : !s.enabled}
              onClick={s.action}
            >
              {s.done ? s.doneLabel : s.label}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
