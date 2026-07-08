"use client";

import React, { useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import TrashIcon from "@/components/icons/TrashIcon";
import { BlackButton } from "@/components/elements/buttons/Buttons";

interface VacancyItem {
  id: number;
  position: string;
  requirements: string;
}

let nextVacancyId = 1;

const createEmptyVacancy = (): VacancyItem => ({
  id: nextVacancyId++,
  position: "",
  requirements: "",
});

function VacancyCard({
  item,
  onChange,
  onRemove,
}: {
  item: VacancyItem;
  onChange: (field: keyof VacancyItem, value: string) => void;
  onRemove: () => void;
}) {
  return (
    <Stack
      className="vacancy-card"
      spacing={2}
      sx={{
        flex: 1,
        minWidth: "260px",
        padding: "1rem",
        borderRadius: "8px",
        backgroundColor: "var(--mui-palette-grey-200)",
      }}
    >
      <BaseInputForm
        label="Должность"
        fullWidth
        value={item.position}
        handleChange={(e) => onChange("position", e.target.value)}
      />
      <BaseTextAreaForm
        label="Требования"
        fullWidth
        value={item.requirements}
        onChange={(e) => onChange("requirements", e.target.value)}
      />

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <IconButton size="small" onClick={onRemove}>
          <TrashIcon width={20} height={20} />
        </IconButton>
      </Box>
    </Stack>
  );
}

export default function VacanciesContent() {
  const [vacancies, setVacancies] = useState<VacancyItem[]>([
    createEmptyVacancy(),
    createEmptyVacancy(),
  ]);

  const updateVacancy = (id: number, field: keyof VacancyItem, value: string) => {
    setVacancies((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const handleAddVacancy = () => setVacancies((prev) => [...prev, createEmptyVacancy()]);

  const handleRemoveVacancy = (id: number) => setVacancies((prev) => prev.filter((item) => item.id !== id));

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Вакансии" base />

        <Box sx={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {vacancies.map((item) => (
            <VacancyCard
              key={item.id}
              item={item}
              onChange={(field, value) => updateVacancy(item.id, field, value)}
              onRemove={() => handleRemoveVacancy(item.id)}
            />
          ))}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <BlackButton label="Добавить новую вакансию" onClick={handleAddVacancy} />
        </Box>
      </Stack>
    </CardLayout>
  );
}
