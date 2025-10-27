/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";
import Select from "react-select";
import { useFormikContext } from "formik";

export default function SelectForm({
  label,
  fullWidth,
  backgroundSecondary = false,
  width,
  inlineLabel = false,
  options,
}: {
  label?: string;
  fullWidth?: boolean;
  inlineLabel?: boolean;
  width?: string;
  backgroundSecondary?: boolean;
  options?: { value: string; label: string }[];
}) {
  const { setFieldValue } = useFormikContext<Record<string, any>>();

  return (
    <Stack
      sx={{
        width: fullWidth ? "100%" : "auto",
        position: "relative",
        zIndex: 100,
        flexDirection: inlineLabel ? "row" : "column",
        alignItems: inlineLabel ? "center" : "flex-start",
        gap: inlineLabel ? "1rem" : "8px",
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <Select
        classNamePrefix="react-select"
        styles={{
          container: (baseStyles) => ({
            ...baseStyles,
            width: "100%",
          }),
          control: (baseStyles) => ({
            ...baseStyles,
            border: "none",
            outline: "none",
            background: backgroundSecondary
              ? "var(--mui-palette-backgroundSecondary-main)"
              : "var(--mui-palette-secondary-main)",
            color: "var(--mui-palette-text-primary)",
            width: width ? width : "100%",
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
            height: "32px",
          }),
        }}
        name="role"
        options={options}
        onChange={(selectedOption) => {
          setFieldValue("role", selectedOption?.value);
        }}
      />
    </Stack>
  );
}
