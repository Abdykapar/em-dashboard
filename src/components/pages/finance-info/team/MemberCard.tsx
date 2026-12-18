import React from "react";
import { Task, TeamMember } from "../data";
import { Avatar, ProgressBar } from "../shared/ui";
import { ClipboardListIcon, EditIcon, PhoneIcon, TrashIcon, WrenchIcon } from "../shared/icons";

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
          <div className="tm-role">
            {isContractor ? "Подрядчик" : m.role || "Сотрудник"}
            {m.sales && <span className="tm-tag">продажи</span>}
          </div>
        </div>
        <button className="st-icon-btn" title="Изменить" onClick={onEdit}><EditIcon /></button>
        <button className="st-icon-btn danger" title="Удалить" onClick={onDelete}><TrashIcon /></button>
      </div>

      <div className="tm-info">
        {isContractor && (
          <div className="tm-line">
            <WrenchIcon />
            <span>{m.work || "—"}{m.contact ? " · контакт: " + m.contact : ""}</span>
          </div>
        )}
        <div className="tm-line">
          <PhoneIcon />
          <span>{m.phone || "—"}</span>
        </div>
        <div className="tm-line">
          <ClipboardListIcon />
          <span>
            Задач: <b>{tasks.length}</b>
            {tasks.length > 0 && " · " + taskPreview}
          </span>
        </div>
      </div>

      {isContractor && (
        <div className="tm-contract">
          <div className="tm-contract-head">
            <span>Договор</span>
            <b>{fmtAmount(m.contract)} млн ₸</b>
          </div>
          <div className="tm-progress">
            <ProgressBar className="flush" value={paidPct} color={paidPct >= 100 ? "var(--green)" : "var(--blue)"} />
            <span>{paidPct}%</span>
          </div>
          <div className="tm-contract-paid">оплачено {fmtAmount(m.paid)} млн ₸</div>
        </div>
      )}
    </div>
  );
}
