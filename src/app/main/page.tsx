import MainLayout from "@/components/layouts/MainLayout";
import MainCards from "@/components/pages/main/MainCards";
import MainCharts from "@/components/pages/main/MainCharts";
import MainUsersCards from "@/components/pages/main/MainUsersCards";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Stack spacing={2}>
        <MainCards />
        <MainCharts />
        <MainUsersCards />
      </Stack>
    </MainLayout>
  );
}
