/* eslint-disable @typescript-eslint/no-explicit-any */
import PieChartCard from "@/components/elements/charts/PieChartCard";
import ContainerTitle from "@/components/elements/ContainerTitle";
import DocumentIcon from "@/components/icons/DocumentIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { month } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import { BarChart } from "@mui/x-charts";
import React, { useMemo } from "react";

const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  compactDisplay: "short"
});

function GeneralInfoCard({ data }: any) {
  const date = new Date();
  const currentMonth = date.getMonth() + 1;
  const lastSixMonths = month.filter((m) =>
    currentMonth <= 6 ? m.key <= 6 : m.key > currentMonth - 6 && m.key <= currentMonth
  );
  const monthLabels = lastSixMonths.map((m) => m.name);
  const normalizedData = Array.from({ length: 12 }, (_, index) => {
    const found = data?.data?.months.find((m: any) => m.month === index);

    return {
      income: found?.income ?? 0,
      expense: found?.expense ?? 0,
      profit: found?.profit ?? 0
    };
  });

  // const incomeData = normalizedData.map((m) => m.income);
  // const expenseData = normalizedData.map((m) => m.expense);
  const profitData = normalizedData.map((m) => m.profit);
  return (
    <CardLayout>
      <Stack spacing="28px">
        <ContainerTitle title="Общие информации продаж" Icon={<DocumentIcon />} />

        <BarChart
          xAxis={[{ data: monthLabels, valueFormatter: (value: string) => value.substring(0, 3) }]}
          yAxis={[
            {
              valueFormatter: (value: number) => compactFormatter.format(value)
            }
          ]}
          series={[
            {
              data: profitData,
              label: "Маржа"
            }
          ]}
          height={300}
          grid={{ vertical: true, horizontal: true }}
          colors={["#22C55E"]}
          hideLegend
          sx={{
            "& .MuiBarElement-root": {
              "& .MuiBarLabel-root": {
                fontSize: "12px",
                fontWeight: "bold",
                fill: "#000"
              }
            }
          }}
        />
      </Stack>
    </CardLayout>
  );
}

export default function AnalyticsBottomCards({
  data,
  source,
  activeCard
}: {
  data: any;
  source: string;
  activeCard?: string;
}) {
  const date = new Date();
  const currentMonth = date.getMonth() + 1;
  const m = month.find((m) => m.key === currentMonth);
  const currentData = useMemo(() => {
    return data?.data?.months.find((m: any) => m.month === currentMonth - 1);
  }, [data, currentMonth]);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "3fr 1fr",
        gap: "1rem"
      }}
    >
      <GeneralInfoCard data={data} />
      <PieChartCard chartTitle={m?.name ?? ""} data={currentData} source={source} activeCard={activeCard} />
    </Box>
  );
}
