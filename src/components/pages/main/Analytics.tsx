import SelectObjects from "@/components/elements/SelectObjects";
import { Stack } from "@mui/material";
import React, { useCallback, useEffect } from "react";
import MainCards from "./MainCards";
import MainCharts from "./MainCharts";
import AnalyticsBottomCards from "../analytics/AnalyticsBottomCards";
import { useBankStatistics } from "@/hooks/service/useBankStatistics";
import { BuildingInterface } from "@/services/building.service";

export default function Analytics() {
  const { data: bankStatistics, fetch } = useBankStatistics();

  const year = new Date().getFullYear();

  useEffect(() => {
    fetch({ data_source_id: "", year: 2026 });
  }, []);

  const handleSelect = useCallback(
    (building?: BuildingInterface | null) => {
      fetch({ data_source_id: building?.id, year: year });
    },
    [fetch, year]
  );

  return (
    <Stack spacing={2}>
      <SelectObjects handleSelect={handleSelect} />
      <MainCards />
      <MainCharts data={{ bankStatistics }} />
      <AnalyticsBottomCards />
    </Stack>
  );
}
