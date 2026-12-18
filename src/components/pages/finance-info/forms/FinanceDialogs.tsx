"use client";

import React, { useCallback, useState } from "react";
import { enqueueSnackbar } from "notistack";
import { TeamMember } from "../data";
import { computeTaskDates, findTask, fmtNum } from "../utils";
import { FinanceInfoState } from "../hooks/useFinanceInfoState";
import { TEAM_COLORS } from "./fields";
import { FloorForm, PhaseForm } from "./StructureForms";
import TaskWizard from "./task/TaskWizard";
import { DeliveryForm, MaterialForm, StockOpForm } from "./SkladForms";
import TeamMemberForm from "./TeamMemberForm";

export type DialogRequest =
  | { kind: "phase" }
  | { kind: "floor"; phaseId?: string }
  | { kind: "task"; phaseId?: string; floorId?: string; taskId?: string }
  | { kind: "material" }
  | { kind: "stock"; type: "in" | "out"; materialId?: string }
  | { kind: "delivery"; materialId?: string }
  | { kind: "member"; member?: TeamMember; onCreated?: (m: TeamMember) => void };

export type OpenDialog = (req: DialogRequest) => void;

const ok = (msg: string) => enqueueSnackbar(msg, { variant: "success" });

/**
 * Owns which form is open. `member` lives in its own slot so it can stack on
 * top of the task wizard ("＋ Новый" assignee).
 */
export function useFinanceDialogs(state: FinanceInfoState) {
  const [main, setMain] = useState<(DialogRequest & { key: number }) | null>(null);
  const [member, setMember] = useState<(Extract<DialogRequest, { kind: "member" }> & { key: number }) | null>(null);

  const open: OpenDialog = useCallback((req) => {
    const key = Date.now();
    if (req.kind === "member") setMember({ ...req, key });
    else setMain({ ...req, key });
  }, []);

  const closeMain = () => setMain(null);
  const { phases, team, materials } = state;

  const dialogs = (
    <>
      {main?.kind === "phase" && (
        <PhaseForm key={main.key} open onClose={closeMain} nextIndex={phases.length + 1}
          onSave={(p) => { state.addPhase(p); closeMain(); ok(`Фаза «${p.name} — ${p.subtitle}» добавлена`); }} />
      )}
      {main?.kind === "floor" && (
        <FloorForm key={main.key} open onClose={closeMain} phases={phases} phaseId={main.phaseId}
          onSave={(phaseId, f) => { state.addFloor(phaseId, f); closeMain(); ok(`Этаж «${f.name}» добавлен`); }} />
      )}
      {main?.kind === "task" && (() => {
        const editing = findTask(phases, main.taskId ?? null);
        return (
          <TaskWizard key={main.key} open onClose={closeMain} phases={phases} team={team}
            phaseId={editing?.phase.id ?? main.phaseId} floorId={editing?.floor.id ?? main.floorId}
            task={editing?.task} taskRange={editing ? computeTaskDates(phases).get(editing.task) : undefined}
            onAddMember={(onCreated) => open({ kind: "member", onCreated })}
            onSave={(phaseId, floorId, t) => {
              if (editing) state.saveTask(editing.task.id, phaseId, floorId, t);
              else state.addTask(phaseId, floorId, t);
              closeMain();
              ok(`Задача «${t.name}» ${editing ? "сохранена" : "создана"}`);
            }} />
        );
      })()}
      {main?.kind === "material" && (
        <MaterialForm key={main.key} open onClose={closeMain} materials={materials}
          onSave={(m) => { state.addMaterial(m, team.find((t) => t.type === "staff")?.name || "—"); closeMain(); ok(`Товар «${m.name}» добавлен на склад`); }} />
      )}
      {main?.kind === "stock" && (
        <StockOpForm key={main.key} open onClose={closeMain} type={main.type} materialId={main.materialId} materials={materials} team={team}
          onSave={(op) => {
            const err = state.addOperation(op);
            if (!err) {
              const m = materials.find((x) => x.id === op.mat);
              closeMain();
              ok(`${op.type === "in" ? "↑ Приход" : "↓ Списание"}: ${fmtNum(op.qty)} ${m?.unit ?? ""} — ${m?.name ?? ""}`);
            }
            return err;
          }} />
      )}
      {main?.kind === "delivery" && (
        <DeliveryForm key={main.key} open onClose={closeMain} materialId={main.materialId} materials={materials}
          onSave={(d) => { state.addDelivery(d); closeMain(); ok(`Поставка ${materials.find((m) => m.id === d.mat)?.name ?? ""} добавлена`); }} />
      )}
      {member && (
        <TeamMemberForm key={member.key} open onClose={() => setMember(null)} member={member.member}
          defaultColor={TEAM_COLORS[team.length % TEAM_COLORS.length]}
          onSave={(data) => {
            const saved = state.saveMember(data, member.member?.id);
            member.onCreated?.(saved);
            setMember(null);
            ok((member.member ? "Сохранено: " : "Добавлено: ") + saved.name);
          }} />
      )}
    </>
  );

  return { open, dialogs };
}
