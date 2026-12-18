import React, { useState } from "react";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { Phase, Task, TeamMember } from "../data";
import { allTasks, sumBy } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import StatCard from "../shared/StatCard";
import { Segmented } from "../shared/ui";
import { FileTextIcon, PlusIcon, UsersIcon, WalletIcon, WrenchIcon } from "../shared/icons";
import MemberCard, { fmtAmount } from "./MemberCard";

type Filter = "all" | TeamMember["type"];
const FILTERS: [Filter, string][] = [["all", "Все"], ["staff", "Сотрудники"], ["contractor", "Подрядчики"]];

interface Props {
  phases: Phase[];
  team: TeamMember[];
  onDelete: (id: string) => void;
  openDialog: OpenDialog;
}

export default function TeamTab({ phases, team, onDelete, openDialog }: Props) {
  const [filter, setFilter] = useState<Filter>("all");
  const [toDelete, setToDelete] = useState<TeamMember | null>(null);

  const tasks = allTasks(phases);
  const tasksOf = (m: TeamMember): Task[] => tasks.filter((t) => t.assignee === m.ava || t.assigneeName === m.name);

  const staff = team.filter((m) => m.type === "staff");
  const contractors = team.filter((m) => m.type === "contractor");
  const contractSum = sumBy(contractors, (m) => m.contract || 0);
  const paid = sumBy(contractors, (m) => m.paid || 0);
  const visible = team.filter((m) => filter === "all" || m.type === filter);
  const deleteTaskCount = toDelete ? tasksOf(toDelete).length : 0;

  return (
    <div className="content">
      <div className="stats-row cols4">
        <StatCard icon={<UsersIcon />} label="Сотрудников" value={staff.length} sub="в команде проекта" />
        <StatCard icon={<WrenchIcon />} label="Подрядчиков" value={contractors.length} sub="на объекте" />
        <StatCard icon={<FileTextIcon />} label="По договорам" value={fmtAmount(contractSum) + " млн"} sub="сумма всех договоров" />
        <StatCard icon={<WalletIcon />} label="Осталось выплатить" value={fmtAmount(contractSum - paid) + " млн"} sub={"оплачено " + fmtAmount(paid) + " млн"} />
      </div>

      <div className="fn-card">
        <div className="team-toolbar">
          <div className="fn-h">
            <span className="fn-h-icon"><UsersIcon /></span>
            <span>Команда и подрядчики</span>
            <span className="fn-sub">кто отвечает за задачи</span>
          </div>
          <Segmented options={FILTERS} value={filter} onChange={setFilter} className="pill" />
          <button className="btn-sm btn-primary team-add" onClick={() => openDialog({ kind: "member" })}>
            <PlusIcon size={14} /> Добавить
          </button>
        </div>

        {visible.length === 0 ? (
          <div className="team-empty">Пока никого нет. Нажмите «+ Добавить».</div>
        ) : (
          <div className="team-grid">
            {visible.map((m) => (
              <MemberCard key={m.id} member={m} tasks={tasksOf(m)} onEdit={() => openDialog({ kind: "member", member: m })} onDelete={() => setToDelete(m)} />
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={!!toDelete}
        question={`Удалить «${toDelete?.name ?? ""}»?`}
        description={deleteTaskCount ? `Назначен на задач: ${deleteTaskCount}. В задачах имя сохранится.` : "Карточка будет удалена из справочника."}
        handleClose={() => setToDelete(null)}
        handleConfirm={() => {
          if (toDelete) onDelete(toDelete.id);
          setToDelete(null);
        }}
      />
    </div>
  );
}
