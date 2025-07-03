import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";

export default function SimpleBarChart() {
  return (
    <BarChart
      xAxis={[{ data: ["Янв", "Фев"] }]}
      series={[{ data: [4, 3, 5] }, { data: [2, 5, 6] }]}
      height={300}
      grid={{ vertical: true, horizontal: true }}
      colors={["#2BA81D", "#C52525"]}
      hideLegend
      yAxis={[
        {
          width: 0,
          disableLine: true,
          disableTicks: true,
          tickLabelStyle: { display: "none" },
        },
      ]}
    />
  );
}
