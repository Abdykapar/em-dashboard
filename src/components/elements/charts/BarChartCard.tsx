import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import SimpleBarChart from "./SimpleBarChart";
import TrendDownIcon from "@/components/icons/TrendDownIcon";

export default function BarChartCard() {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title='Расходы' Icon={<TrendDownIcon color='var(--mui-palette-info-main)' />} />
        <SimpleBarChart />
      </Stack>
    </CardLayout>
  );
}
