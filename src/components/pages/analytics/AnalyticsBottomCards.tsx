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
  compactDisplay: "short",
});

function GeneralInfoCard({ data }: any) {
  const monthLabels = month.map((m) => m.name);
  const normalizedData = Array.from({ length: 12 }, (_, index) => {
    const found = data?.monthly_sales.find((m: any) => m.month === index + 1);

    return {
      count: found?.count ?? 0,
    };
  });

  const countData = normalizedData.map((m) => m.count);
  return (
    <CardLayout>
      <Stack spacing="28px">
        <ContainerTitle
          title="Общие информации продаж"
          Icon={<DocumentIcon />}
        />

        <BarChart
          xAxis={[
            {
              data: monthLabels,
              valueFormatter: (value: string) => value.substring(0, 3),
            },
          ]}
          yAxis={[
            {
              valueFormatter: (value: number) => compactFormatter.format(value),
            },
          ]}
          series={[
            {
              data: countData,
              label: "Продажи",
            },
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
                fill: "#000",
              },
            },
          }}
        />
      </Stack>
    </CardLayout>
  );
}

export default function AnalyticsBottomCards({
  data,
  source,
  activeCard,
  apartmentSalesData,
}: {
  data: any;
  source: string;
  activeCard?: string;
  apartmentSalesData?: any;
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
        gap: "1rem",
      }}
    >
      <GeneralInfoCard data={apartmentSalesData} />
      <PieChartCard
        chartTitle={m?.name ?? ""}
        data={currentData}
        source={source}
        activeCard={activeCard}
      />
    </Box>
  );
}
