import { Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";

export default function InputForm({
  label,
  fullWidth,
}: {
  label?: string;
  fullWidth?: boolean;
}) {
  return (
    <Stack spacing={1} sx={{ width: fullWidth ? "100%" : "auto" }}>
      {label && <BaseText>{label}</BaseText>}
      <input className='input-form' />
    </Stack>
  );
}
