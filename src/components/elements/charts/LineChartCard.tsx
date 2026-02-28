import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import PresentationIcon from "@/components/icons/PresentationIcon";
import BasicArea from "./BasicArea";
import { AnalyticsInterface } from "@/services/analytics.service";

export default function LineChartCard({ data }: { data: AnalyticsInterface }) {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle title="График" Icon={<PresentationIcon color="var(--mui-palette-info-main)" />} />
        <BasicArea data={data} />
      </Stack>
    </CardLayout>
  );
}
