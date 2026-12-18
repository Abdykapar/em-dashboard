"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layouts/MainLayout";
import { useSourceId } from "@/hooks/service/useSourceId";
import FinanceTab from "./finance/FinanceTab";
import GrafikTab from "./grafik/GrafikTab";
import SkladTab from "./sklad/SkladTab";
import TeamTab from "./team/TeamTab";
import { useFinanceInfoState } from "./hooks/useFinanceInfoState";
import { useFinanceInfoStore } from "./hooks/FinanceInfoStore";
import { useFinanceDialogs } from "./forms/FinanceDialogs";
import { ChevronLeftIcon } from "./shared/icons";
import { cx } from "./utils";

const TABS = [
  { id: "grafik", label: "График" },
  { id: "finances", label: "Финансы" },
  { id: "team", label: "Команда" },
  { id: "sklad", label: "Склад" },
] as const;
type TabId = (typeof TABS)[number]["id"];

/** Name of a backend object, or of one added locally on the list page. */
function useObjectName(objectId: string) {
  const local = useFinanceInfoStore().localObjects.find((o) => o.id === objectId);
  const { data, fetch } = useSourceId();
  useEffect(() => {
    if (!local) fetch(objectId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [objectId, local]);
  return local?.name ?? data?.name ?? "";
}

/** One construction object: schedule, finances, team and stock. */
export default function ObjectPage({ objectId }: { objectId: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("grafik");
  const name = useObjectName(objectId);
  const state = useFinanceInfoState(objectId);
  const { open, dialogs } = useFinanceDialogs(state);

  return (
    <MainLayout>
      <div className="fi-page">
        <div className="fi-header">
          <button className="fi-back" onClick={() => router.push("/finance-info")} aria-label="К списку объектов">
            <ChevronLeftIcon />
          </button>
          <div className="fi-title">{name}</div>
          <div className="fi-tabs">
            {TABS.map((t) => (
              <button key={t.id} className={cx("fi-tab", tab === t.id && "active")} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tab === "grafik" && <GrafikTab state={state} openDialog={open} />}
        {tab === "finances" && <FinanceTab phases={state.phases} team={state.team} />}
        {tab === "team" && <TeamTab phases={state.phases} team={state.team} onDelete={state.deleteMember} openDialog={open} />}
        {tab === "sklad" && <SkladTab materials={state.materials} operations={state.operations} deliveries={state.deliveries} openDialog={open} />}
      </div>
      {dialogs}
    </MainLayout>
  );
}
