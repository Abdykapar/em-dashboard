/* eslint-disable @typescript-eslint/no-explicit-any */
// import BarChartCard from "@/components/elements/charts/BarChartCard";
import LineChartCard from "@/components/elements/charts/LineChartCard";
import { Box } from "@mui/material";
import React from "react";

export default function MainCharts({ data }: any) {
  const { bankStatistics } = data ?? {};
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "1rem" }}>
      <LineChartCard data={bankStatistics} />
      {/* <BarChartCard data={bankStatistics} /> */}
    </Box>
  );
}
