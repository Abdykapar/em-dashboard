import BarChartCard from "@/components/elements/charts/BarChartCard";
import LineChartCard from "@/components/elements/charts/LineChartCard";
import { Box } from "@mui/material";
import React from "react";

export default function MainCharts() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "1rem" }}>
      <LineChartCard />
      <BarChartCard />
    </Box>
  );
}
