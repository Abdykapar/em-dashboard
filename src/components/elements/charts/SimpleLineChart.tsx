import * as React from "react";
import { LineChart } from "@mui/x-charts/LineChart";

const margin = { right: 24 };
const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
const xLabels = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен"];

export default function SimpleLineChart() {
  return (
    <LineChart
      height={300}
      series={[
        { data: pData, label: "pv" },
        { data: uData, label: "uv" },
      ]}
      xAxis={[{ scaleType: "point", data: xLabels }]}
      yAxis={[{ width: 50 }]}
      margin={margin}
      colors={["#2BA81D", "#C52525"]}
      grid={{ horizontal: true }}
      hideLegend
      sx={{
        "& .MuiChartsGrid-line": {
          strokeDasharray: "5 5",
          stroke: "#d0d0d0",
          strokeWidth: 1,
        },
      }}
      slotProps={{
        line: {
          style: {
            strokeWidth: 2, // Keep the line visible
          },
        },
        mark: {
          style: {
            display: "none", // Hide the dots/markers
          },
        },
      }}
    />
  );
}
