import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import TrendDownIcon from "@/components/icons/TrendDownIcon";
import SimpelPieChart from "./SimpelPieChart";

export default function PieChartCard() {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title='Распределение' Icon={<TrendDownIcon />} />
        <SimpelPieChart />
      </Stack>
    </CardLayout>
  );
}
