import PieChartCard from "@/components/elements/charts/PieChartCard";
import { Box } from "@mui/material";
import React from "react";

export default function AnalyticsBottomCards() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
      <PieChartCard />
    </Box>
  );
}
