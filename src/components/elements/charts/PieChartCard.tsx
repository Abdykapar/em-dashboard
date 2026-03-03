/* eslint-disable @typescript-eslint/no-explicit-any */
import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import TrendDownIcon from "@/components/icons/TrendDownIcon";
import SimpelPieChart from "./SimpelPieChart";

export default function PieChartCard({
  chartTitle,
  data,
  source,
  activeCard
}: {
  chartTitle: string;
  data: any;
  source: string;
  activeCard?: string;
}) {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title="Статистика" Icon={<TrendDownIcon />} />
        <SimpelPieChart title={chartTitle} data={data} source={source} activeCard={activeCard} />
      </Stack>
    </CardLayout>
  );
}
