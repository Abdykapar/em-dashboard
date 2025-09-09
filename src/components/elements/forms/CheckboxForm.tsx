"use client";

import CheckBoxOutline from "@/components/icons/CheckBoxOutline";
import CheckBoxSelectedIcon from "@/components/icons/CheckBoxSelectedIcon";
import { Checkbox, FormControlLabel, Stack } from "@mui/material";
import React, { ReactNode } from "react";

export default function CheckboxForm({
  label,
  fullWidth,
  name,
  handleChange,
  value,
}: {
  label: ReactNode;
  name: string;
  fullWidth?: boolean;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string | number | readonly string[] | undefined;
}) {
  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? "100%" : "auto",
      }}
    >
      <FormControlLabel
        control={
          <Checkbox
            icon={<CheckBoxOutline />}
            checkedIcon={<CheckBoxSelectedIcon />}
            onChange={handleChange}
            name={name}
            value={value}
          />
        }
        label={label}
      />
    </Stack>
  );
}
