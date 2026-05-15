import React, { useEffect, useMemo } from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import MainUsersCards from "./MainUsersCards";
import { Stack } from "@mui/material";
import useAnalyticsHook from "@/hooks/useAnalyticsHook";
import { useClientsList } from "@/hooks/service/useClientsList";
import { useSourceList } from "@/hooks/service/useSourceList";

export default function MainPage() {
  const { data, bankCash, employeeStats, handleAvtiveCard, activeCard } =
    useAnalyticsHook();
  const { count, fetch, data: clientsData } = useClientsList(false);
  const { data: sources } = useSourceList();

  const currentSource = useMemo(() => {
    return sources?.[0];
  }, [sources]);

  useEffect(() => {
    fetch({ pageSize: 10 });
  }, []);

  return (
    <Stack spacing={2}>
      <MainCards
        activeCard={activeCard || ""}
        setActiveCard={handleAvtiveCard}
        employeeStats={employeeStats}
        bankCash={bankCash}
        totalClients={count}
        source={currentSource}
      />
      <MainCharts data={{ bankStatistics: data }} />
      <MainUsersCards clientsData={clientsData} />
    </Stack>
  );
}
