/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { month } from "@/utils/contstants";

export default function SimpleBarChart({ data }: any) {
  const date = new Date();
  const currentMonth = date.getMonth() + 1;
  const lastSixMonths = month.filter((m) =>
    currentMonth <= 6
      ? m.key <= 6
      : m.key > currentMonth - 6 && m.key <= currentMonth,
  );
  const monthLabels = lastSixMonths.map((m) => m.name);
  const normalizedData = Array.from({ length: 12 }, (_, index) => {
    const found = data?.data?.months.find((m: any) => m.month === index);

    return {
      income: found?.income ?? 0,
      expense: found?.expense ?? 0,
      profit: found?.profit ?? 0,
    };
  });

  const incomeData = normalizedData.map((m) => m.income);
  const expenseData = normalizedData.map((m) => m.expense);
  const profitData = normalizedData.map((m) => m.profit);
  return (
    <BarChart
      xAxis={[
        {
          data: monthLabels,
          valueFormatter: (value: string) => value.substring(0, 3),
        },
      ]}
      series={[
        {
          data: incomeData,
          label: "Доход",
        },
        {
          data: expenseData,
          label: "Расход",
        },
        {
          data: profitData,
          label: "Маржа",
        },
      ]}
      height={300}
      grid={{ vertical: true, horizontal: true }}
      colors={["#22C55E", "#EF4444", "#2664EB"]}
      hideLegend
      yAxis={[
        {
          width: 0,
          disableLine: true,
          disableTicks: true,
          tickLabelStyle: { display: "none" },
        },
      ]}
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
  );
}
