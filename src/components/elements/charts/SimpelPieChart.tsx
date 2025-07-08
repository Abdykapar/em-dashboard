"use client";

import { Box, Stack } from "@mui/material";
import { PieChart } from "@mui/x-charts";
import React from "react";
import BaseText from "../Texts";

const data = [
  { label: "Group A", value: 400, color: "#0088FE" },
  { label: "Group B", value: 300, color: "#00C49F" },
  { label: "Group C", value: 300, color: "#FFBB28" },
  { label: "Group D", value: 200, color: "#FF8042" },
];

const settings = {
  margin: { right: 5 },
  width: 126,
  height: 126,
};

function LegendItem({ color, title }: { color: string; title: string }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Box
        sx={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          backgroundColor: color,
        }}
      />
      <BaseText>{title}</BaseText>
    </Box>
  );
}

export default function SimpelPieChart({ title }: { title: string }) {
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <BaseText>{title}</BaseText>
      </Box>
      <Box sx={{ position: "relative" }}>
        <PieChart
          series={[{ innerRadius: 51, outerRadius: 60, data }]}
          hideLegend
          {...settings}
        />
        <Stack
          spacing={1}
          sx={{
            justifyContent: "center",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <BaseText>645к</BaseText>
          <BaseText sxStyle={{ color: "red.main" }}>425к</BaseText>
        </Stack>
      </Box>
      <Stack spacing={2} sx={{ alignItems: "center" }}>
        {data.map((d) => (
          <LegendItem key={d.label} color={d.color} title={d.label} />
        ))}
      </Stack>
    </Stack>
  );
}
