"use client";

import { PieChart } from "@mui/x-charts";
import React from "react";

const data = [
  { label: "Group A", value: 400, color: "#0088FE" },
  { label: "Group B", value: 300, color: "#00C49F" },
  { label: "Group C", value: 300, color: "#FFBB28" },
  { label: "Group D", value: 200, color: "#FF8042" },
];

const settings = {
  margin: { right: 5 },
  width: 200,
  height: 200,
};

export default function SimpelPieChart() {
  return (
    <PieChart
      series={[{ innerRadius: 80, outerRadius: 100, data }]}
      slotProps={{
        legend: {
          direction: "row",
          position: { vertical: "bottom", horizontal: "middle" },
        },
      }}
      {...settings}
    />
  );
}
