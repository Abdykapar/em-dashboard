import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import TrendDownIcon from "@/components/icons/TrendDownIcon";
import SimpelPieChart from "./SimpelPieChart";

export default function PieChartCard({ chartTitle }: { chartTitle: string }) {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title='Распределение' Icon={<TrendDownIcon />} />
        <SimpelPieChart title={chartTitle} />
      </Stack>
    </CardLayout>
  );
}
