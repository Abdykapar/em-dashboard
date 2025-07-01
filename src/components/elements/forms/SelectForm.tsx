"use client";

import { Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";
import Select from "react-select";

export default function SelectForm({
  label,
  fullWidth,
  backgroundSecondary = false,
}: {
  label?: string;
  fullWidth?: boolean;
  backgroundSecondary?: boolean;
}) {
  const options = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];
  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? "100%" : "auto",
        position: "relative",
        zIndex: 100,
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <Select
        styles={{
          control: (baseStyles) => ({
            ...baseStyles,
            border: "none",
            outline: "none",
            background: backgroundSecondary
              ? "var(--mui-palette-backgroundSecondary-main)"
              : "var(--mui-palette-secondary-main)",
            color: "var(--mui-palette-text-primary)",
          }),
          option: (base, { isFocused }) => ({
            ...base,
            backgroundColor: isFocused
              ? "var(--mui-palette-secondary-dark)"
              : "var(--mui-palette-secondary-main)",
            color: "var(--mui-palette-text-primary)",
          }),
          singleValue: (baseStyles) => ({
            ...baseStyles,
            color: "var(--mui-palette-text-primary)",
          }),
          input: (baseStyles) => ({
            ...baseStyles,
            color: "var(--mui-palette-text-primary)",
          }),
        }}
        options={options}
      />
    </Stack>
  );
}
