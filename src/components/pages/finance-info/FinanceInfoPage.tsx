"use client";

import MainLayout from "@/components/layouts/MainLayout";
import React, { useState } from "react";
import FinanceTab from "./finance/FinanceTab";
import GrafikTab from "./grafik/GrafikTab";
import SkladTab from "./sklad/SkladTab";
import TeamTab from "./team/TeamTab";
import { useFinanceInfoState } from "./hooks/useFinanceInfoState";
import { useFinanceDialogs } from "./forms/FinanceDialogs";
import { cx } from "./utils";

const TABS = [
  { id: "finances", label: "Финансы" },
  { id: "grafik", label: "График" },
  { id: "sklad", label: "Склад" },
  { id: "team", label: "Команда" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function FinanceInfoPage() {
  const [tab, setTab] = useState<TabId>("finances");
  const state = useFinanceInfoState();
  const { open, dialogs } = useFinanceDialogs(state);

  return (
    <MainLayout>
      <div className="fi-page">
        <div className="tabs-bar">
          {TABS.map((t) => (
            <button key={t.id} className={cx("tab", tab === t.id && "active")} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        {tab === "finances" && <FinanceTab phases={state.phases} team={state.team} />}
        {tab === "grafik" && <GrafikTab phases={state.phases} openDialog={open} />}
        {tab === "sklad" && (
          <SkladTab materials={state.materials} operations={state.operations} deliveries={state.deliveries} openDialog={open} />
        )}
        {tab === "team" && <TeamTab phases={state.phases} team={state.team} onDelete={state.deleteMember} openDialog={open} />}
      </div>
      {dialogs}
    </MainLayout>
  );
}
