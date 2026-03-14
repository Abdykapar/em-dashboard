/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Box, Stack } from "@mui/material";
import { PieChart } from "@mui/x-charts";
import React, { useMemo } from "react";
import BaseText from "../Texts";
import { useRouter } from "next/navigation";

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

const compactFormatter = new Intl.NumberFormat("en", {
  notation: "compact",
  compactDisplay: "short",
});

export default function SimpelPieChart({
  title,
  data,
  source,
  activeCard,
}: {
  title: string;
  data: any;
  source: string;
  activeCard?: string;
}) {
  const router = useRouter();
  const series = useMemo(() => {
    return [
      { label: "Прибыль", value: data?.income || 0, color: "#2664EB" },
      { label: "Расходы", value: data?.expense || 0, color: "#EF4444" },
      { label: "Маржа", value: data?.profit || 0, color: "#00C49F" },
    ];
  }, [data]);
  return (
    <Stack spacing={2} sx={{ height: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <BaseText>{title}</BaseText>
      </Box>
      <Box sx={{ position: "relative" }}>
        <PieChart
          series={[{ innerRadius: 51, outerRadius: 60, data: series }]}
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
          <BaseText>{compactFormatter.format(data?.income || 0)}</BaseText>
          <BaseText sxStyle={{ color: "red.main" }}>
            {compactFormatter.format(data?.expense || 0)}
          </BaseText>
        </Stack>
      </Box>
      {series && series.length > 0 && (
        <Stack spacing={1}>
          {series.map((s) => (
            <LegendItem key={s.label} color={s.color} title={`${s.label}`} />
          ))}
        </Stack>
      )}

      <Box sx={{ display: "flex" }}>
        <button
          style={{
            color: "var(--mui-palette-info-main)",
            textDecoration: "underline",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() =>
            router.push(`/analytics/${activeCard}?source=${source}`)
          }
        >
          Подробнее
        </button>
      </Box>
    </Stack>
  );
}
