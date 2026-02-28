import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
// import { AnalyticsInterface } from "@/services/analytics.service";

// const month = [
//   {
//     key: 1,
//     label: "Янв"
//   },
//   {
//     key: 2,
//     label: "Фев"
//   },
//   {
//     key: 3,
//     label: "Мар"
//   },
//   {
//     key: 4,
//     label: "Апр"
//   },
//   {
//     key: 5,
//     label: "Май"
//   },
//   {
//     key: 6,
//     label: "Июн"
//   },
//   {
//     key: 7,
//     label: "Июл"
//   },
//   {
//     key: 8,
//     label: "Авг"
//   },
//   {
//     key: 9,
//     label: "Сен"
//   },
//   {
//     key: 10,
//     label: "Окт"
//   },
//   {
//     key: 11,
//     label: "Ноя"
//   },
//   {
//     key: 12,
//     label: "Дек"
//   }
// ];

export default function SimpleBarChart() {
  return (
    <BarChart
      xAxis={[{ data: ["Янв", "Фев"] }]}
      series={[
        {
          data: [4, 3, 5],
          label: "Series 1"
        },
        {
          data: [2, 5, 6],
          label: "Series 2"
        }
      ]}
      height={300}
      grid={{ vertical: true, horizontal: true }}
      colors={["#2BA81D", "#C52525"]}
      hideLegend
      yAxis={[
        {
          width: 0,
          disableLine: true,
          disableTicks: true,
          tickLabelStyle: { display: "none" }
        }
      ]}
      sx={{
        "& .MuiBarElement-root": {
          "& .MuiBarLabel-root": {
            fontSize: "12px",
            fontWeight: "bold",
            fill: "#000"
          }
        }
      }}
      barLabel="value"
    />
  );
}
