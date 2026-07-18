/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseText from "@/components/elements/Texts";
import TrashIcon from "@/components/icons/TrashIcon";
import PlusIcon from "@/components/icons/PlusIcon";

export interface StatItem {
  number: string;
  label: string;
}

const MAX_STATISTICS = 5;

export default function Statistics({ name }: { name: string }) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const stats: StatItem[] = values[name];
  const onStatsChange = (newStats: StatItem[]) => setFieldValue(name, newStats);

  return (
    <Stack spacing={2}>
      <BaseText>Статистика</BaseText>
      {stats.map((stat, index) => (
        <Box key={index} sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}>
          <BaseInputForm
            label="Число"
            fullWidth
            value={stat.number}
            handleChange={(e) => {
              const newStats = [...stats];
              newStats[index] = { ...newStats[index], number: e.target.value };
              onStatsChange(newStats);
            }}
          />
          <BaseInputForm
            label="Текст"
            fullWidth
            value={stat.label}
            handleChange={(e) => {
              const newStats = [...stats];
              newStats[index] = { ...newStats[index], label: e.target.value };
              onStatsChange(newStats);
            }}
          />
          {index > 0 && (
            <IconButton
              onClick={() => {
                const newStats = stats.filter((_, i) => i !== index);
                onStatsChange(newStats);
              }}
              size="small"
              disabled={stats.length <= 1}
            >
              <TrashIcon />
            </IconButton>
          )}
        </Box>
      ))}
      {stats.length < MAX_STATISTICS && (
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton
            onClick={() => onStatsChange([...stats, { number: "", label: "" }])}
            size="small"
            disabled={stats.length >= MAX_STATISTICS}
          >
            <PlusIcon />
          </IconButton>
        </Box>
      )}
    </Stack>
  );
}
