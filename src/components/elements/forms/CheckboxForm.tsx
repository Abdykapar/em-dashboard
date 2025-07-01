"use client";

import CheckBoxOutline from "@/components/icons/CheckBoxOutline";
import CheckBoxSelectedIcon from "@/components/icons/CheckBoxSelectedIcon";
import { Checkbox, FormControlLabel, Stack } from "@mui/material";
import React, { ReactNode } from "react";

export default function CheckboxForm({
  label,
  fullWidth,
  name,
}: {
  label: ReactNode;
  name: string;
  fullWidth?: boolean;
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
            onChange={() => {}}
            name={name}
          />
        }
        label={label}
      />
    </Stack>
  );
}
