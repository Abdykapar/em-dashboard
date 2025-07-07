import CardLayout from "@/components/layouts/CardLayout";
import React from "react";
import SimpleLineChart from "./SimpleLineChart";
import { Stack } from "@mui/material";
import ContainerTitle from "../ContainerTitle";
import PresentationIcon from "@/components/icons/PresentationIcon";

export default function LineChartCard() {
  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle
          title='График'
          Icon={<PresentationIcon color='var(--mui-palette-primary-main)' />}
        />
        <SimpleLineChart />
      </Stack>
    </CardLayout>
  );
}
