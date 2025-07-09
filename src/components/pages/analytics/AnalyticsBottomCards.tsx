import PieChartCard from "@/components/elements/charts/PieChartCard";
import SimpleBarChart from "@/components/elements/charts/SimpleBarChart";
import ContainerTitle from "@/components/elements/ContainerTitle";
import SimpleSlider from "@/components/elements/forms/SimpleSlider";
import BaseText from "@/components/elements/Texts";
import DocumentIcon from "@/components/icons/DocumentIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

function GeneralInfoCard() {
  return (
    <CardLayout>
      <Stack spacing='28px'>
        <ContainerTitle title='Общие информации' Icon={<DocumentIcon />} />

        <Stack spacing={2}>
          <BaseText sxStyle={{ paddingBottom: "0.5rem" }}>
            Количество квартир:
          </BaseText>
          <SimpleSlider firstMark={0} lastMark={100} />
          <BaseText>Продажа квартир:</BaseText>
          <SimpleBarChart />
        </Stack>
      </Stack>
    </CardLayout>
  );
}

export default function AnalyticsBottomCards() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "1rem",
      }}
    >
      <PieChartCard chartTitle='Февраль' />
      <PieChartCard chartTitle='Март' />
      <PieChartCard chartTitle='Апрель' />
      <GeneralInfoCard />
    </Box>
  );
}
