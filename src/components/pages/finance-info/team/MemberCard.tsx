import React from "react";
import { Task, TeamMember } from "../data";
import { Avatar, Badge, ProgressBar } from "../shared/ui";

/** Amount in millions, up to one decimal: 12.5 → "12,5" */
export const fmtAmount = (v?: number) => (+(v || 0)).toLocaleString("ru", { maximumFractionDigits: 1 });

interface Props {
  member: TeamMember;
  tasks: Task[];
  onEdit: () => void;
  onDelete: () => void;
}

export default function MemberCard({ member: m, tasks, onEdit, onDelete }: Props) {
  const isContractor = m.type === "contractor";
  const paidPct = isContractor && m.contract ? Math.round(((m.paid || 0) / m.contract) * 100) : 0;
  const taskPreview = tasks.slice(0, 2).map((t) => t.name).join(", ") + (tasks.length > 2 ? "…" : "");

  return (
    <div className="tm-card">
      <div className="tm-head">
        <Avatar initials={m.ava} color={m.color} size="lg" />
        <div className="tm-head-text">
          <div className="tm-name">{m.name}</div>
          <div className="tm-badges">
            <Badge tone={isContractor ? "orange" : "blue"}>{isContractor ? "🔧 Подрядчик" : m.role || "Сотрудник"}</Badge>
            {m.sales && <Badge tone="green">продажи</Badge>}
          </div>
        </div>
      </div>

      <div className="tm-info">
        {isContractor && (
          <>
            🛠 {m.work || "—"}
            {m.contact ? " · контакт: " + m.contact : ""}
            <br />
          </>
        )}
        📞 {m.phone || "—"}
        <br />
        📋 Задач: <b>{tasks.length}</b>
        {tasks.length > 0 && " · " + taskPreview}
      </div>

      {isContractor && (
        <div>
          <div className="tm-contract">
            <span>Договор: <b>{fmtAmount(m.contract)} млн</b></span>
            <span className="tm-contract-paid">оплачено {fmtAmount(m.paid)} млн · {paidPct}%</span>
          </div>
          <ProgressBar className="flush" value={paidPct} color={paidPct >= 100 ? "var(--green)" : "var(--orange)"} />
        </div>
      )}

      <div className="tm-actions">
        <button className="tm-act" onClick={onEdit}>✎ Изменить</button>
        <button className="tm-act danger" onClick={onDelete}>Удалить</button>
      </div>
    </div>
  );
}
