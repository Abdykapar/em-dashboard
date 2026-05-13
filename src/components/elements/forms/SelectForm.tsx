/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Stack } from "@mui/material";
import React, { useMemo } from "react";
import BaseText from "../Texts";
import Select from "react-select";
import { useFormikContext } from "formik";
import CustomErrorMessage from "./CustomErrorMessage";

export default function SelectForm({
  label,
  fullWidth,
  backgroundSecondary = false,
  width,
  inlineLabel = false,
  options,
  name,
  placeholder,
  disabled,
}: {
  label?: string;
  fullWidth?: boolean;
  inlineLabel?: boolean;
  width?: string;
  backgroundSecondary?: boolean;
  options?: { value: string | number; label: string | number }[];
  name: string;
  placeholder?: string;
  disabled?: boolean;
}) {
  const { setFieldValue, errors, values } =
    useFormikContext<Record<string, any>>();

  const value = useMemo(() => {
    const id = values[name];
    const option = options?.find((o) => o?.value === id);
    return option ?? null;
  }, [values, name, options]);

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
        isDisabled={disabled}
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
        name={name}
        options={options}
        onChange={(selectedOption) => {
          setFieldValue(name, selectedOption?.value);
        }}
        placeholder={placeholder}
        value={value}
      />
      {errors?.[name || ""] && (
        <CustomErrorMessage message={errors[name ?? ""]} />
      )}
    </Stack>
  );
}
