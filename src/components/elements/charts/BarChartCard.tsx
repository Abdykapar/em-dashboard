import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import SimpleBarChart from "./SimpleBarChart";
import TrendDownIcon from "@/components/icons/TrendDownIcon";
import { AnalyticsInterface } from "@/services/analytics.service";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function BarChartCard({ data }: { data: AnalyticsInterface }) {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title="Расходы" Icon={<TrendDownIcon color="var(--mui-palette-info-main)" />} />
        <SimpleBarChart data={data} />
      </Stack>
    </CardLayout>
  );
}
