import SelectObjects from "@/components/elements/SelectObjects";
import { Stack } from "@mui/material";
import React from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import AnalyticsBottomCards from "../analytics/AnalyticsBottomCards";
import useAnalyticsHook from "@/hooks/useAnalyticsHook";

export default function Analytics() {
  const { data, bankCash, employeeStats, handleSelect, handleAvtiveCard, activeCard, building } =
    useAnalyticsHook();

  return (
    <Stack spacing={2}>
      <SelectObjects handleSelect={handleSelect} />
      <MainCards
        employeeStats={employeeStats}
        bankCash={bankCash}
        activeCard={activeCard || ""}
        setActiveCard={handleAvtiveCard}
      />
      <MainCharts data={{ bankStatistics: data }} />
      <AnalyticsBottomCards data={data} source={building?.id || ""} activeCard={activeCard} />
    </Stack>
  );
}
