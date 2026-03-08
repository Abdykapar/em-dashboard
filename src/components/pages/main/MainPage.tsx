import React from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import MainUsersCards from "./MainUsersCards";
import { Stack } from "@mui/material";
import useAnalyticsHook from "@/hooks/useAnalyticsHook";

export default function MainPage() {
  const { data, bankCash, employeeStats, handleAvtiveCard, activeCard } = useAnalyticsHook();

  return (
    <Stack spacing={2}>
      <MainCards
        activeCard={activeCard || ""}
        setActiveCard={handleAvtiveCard}
        employeeStats={employeeStats}
        bankCash={bankCash}
      />
      <MainCharts data={{ bankStatistics: data }} />
      <MainUsersCards />
    </Stack>
  );
}
