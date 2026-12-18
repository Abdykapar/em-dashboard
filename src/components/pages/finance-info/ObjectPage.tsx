"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CircularProgress } from "@mui/material";
import MainLayout from "@/components/layouts/MainLayout";
import { useSourceId } from "@/hooks/service/useSourceId";
import FinanceTab from "./finance/FinanceTab";
import GrafikTab from "./grafik/GrafikTab";
import SkladTab from "./sklad/SkladTab";
import TeamTab from "./team/TeamTab";
import { useFinanceInfoState } from "./hooks/useFinanceInfoState";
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

/** Name of the backend object. */
function useObjectName(objectId: string) {
  const { data, fetch } = useSourceId();
  useEffect(() => {
    fetch(objectId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [objectId]);
  return data?.name ?? "";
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

        {state.loading ? (
          <div className="fi-objects-loading"><CircularProgress size={28} /></div>
        ) : state.loadError ? (
          <div className="card fi-empty lg">
            {state.loadError}
            <div><button className="btn-sm" onClick={state.retry}>Повторить</button></div>
          </div>
        ) : (
          <>
            {tab === "grafik" && <GrafikTab state={state} openDialog={open} />}
            {tab === "finances" && (
              <FinanceTab
                phases={state.phases}
                team={state.team}
                deals={state.deals}
                assumptions={state.assumptions}
                onAssumptionsChange={state.setAssumptions}
                onAddDeal={state.addDeal}
                onUpdateDeal={state.updateDeal}
                onDeleteDeal={state.deleteDeal}
              />
            )}
            {tab === "team" && <TeamTab phases={state.phases} team={state.team} onDelete={state.deleteMember} openDialog={open} />}
            {tab === "sklad" && (
              <SkladTab materials={state.materials} operations={state.operations} deliveries={state.deliveries} needs={state.needs} openDialog={open} />
            )}
          </>
        )}
      </div>
      {dialogs}
    </MainLayout>
  );
}
