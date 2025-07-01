"use client";

import ContainerTitle from "@/components/elements/ContainerTitle";
import RadioForm from "@/components/elements/forms/RadioForm";
import ColorFilterIcon from "@/components/header/ColorFilterIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack, useColorScheme } from "@mui/material";
import React from "react";

const themeOptions = [
  {
    key: "light",
    title: "Светлый режим",
  },
  {
    key: "dark",
    title: "Темный режим",
  },
];

export default function ThemeSelectForm() {
  const { mode, setMode } = useColorScheme();

  return (
    <CardLayout>
      <Stack spacing={1}>
        <ContainerTitle
          title='Выбор цветовой схемы'
          Icon={<ColorFilterIcon />}
        />
        <RadioForm
          options={themeOptions}
          name='theme'
          value={mode}
          handleChange={(event) =>
            setMode(event.target.value as "light" | "dark")
          }
        />
      </Stack>
    </CardLayout>
  );
}
