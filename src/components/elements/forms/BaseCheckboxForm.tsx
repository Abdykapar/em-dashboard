"use client";

import CheckBoxOutline from "@/components/icons/CheckBoxOutline";
import CheckBoxSelectedIcon from "@/components/icons/CheckBoxSelectedIcon";
import { Checkbox, FormControlLabel, Stack } from "@mui/material";
import React, { ReactNode } from "react";

export default function BaseCheckboxForm({
  label,
  fullWidth,
  name,
  value,
  onChange,
  checked,
}: {
  label: ReactNode;
  name: string;
  fullWidth?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
  checked: boolean;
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
            onChange={onChange}
            name={name}
            value={value}
            checked={checked}
          />
        }
        label={label}
      />
    </Stack>
  );
}
