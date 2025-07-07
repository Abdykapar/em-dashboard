import MainLayout from "@/components/layouts/MainLayout";
import AnalyticsBottomCards from "@/components/pages/analytics/AnalyticsBottomCards";
import MainCards from "@/components/pages/main/MainCards";
import MainCharts from "@/components/pages/main/MainCharts";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Stack spacing={2}>
        <MainCards />
        <MainCharts />
        <AnalyticsBottomCards />
      </Stack>
    </MainLayout>
  );
}
