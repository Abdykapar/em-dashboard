/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import CheckBoxOutline from "@/components/icons/CheckBoxOutline";
import CheckBoxSelectedIcon from "@/components/icons/CheckBoxSelectedIcon";
import { Checkbox, FormControlLabel, Stack } from "@mui/material";
import { getIn, useFormikContext } from "formik";
import React, { ReactNode } from "react";

export default function CheckboxForm({
  label,
  fullWidth,
  name,
  value,
  onChange,
}: {
  label: ReactNode;
  name: string;
  fullWidth?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
}) {
  const data = useFormikContext<Record<string, any>>();
  const { setFieldValue, values } = data ?? {};

  const fieldValue = getIn(values, name);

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
            onChange={(e) => {
              if (onChange) onChange(e);
              else setFieldValue(name, e.target.checked);
            }}
            name={name}
            value={value}
            checked={!!fieldValue || false}
          />
        }
        label={label}
      />
    </Stack>
  );
}
