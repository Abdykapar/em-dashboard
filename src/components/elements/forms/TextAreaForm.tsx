import { Stack } from "@mui/material";
import React from "react";
import BaseText from "../Texts";

export default function TextAreaForm({
  label,
  name,
  fullWidth,
  placeholder,
  inputProps,
}: {
  label?: string;
  fullWidth?: boolean;
  placeholder?: string;
  inputProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
  name?: string;
}) {
  return (
    <Stack
      spacing={1}
      sx={{
        width: fullWidth ? "100%" : "auto",
      }}
    >
      {label && <BaseText>{label}</BaseText>}
      <textarea
        className='textarea-form'
        placeholder={placeholder}
        {...inputProps}
        name={name}
        style={{
          ...inputProps?.style,
          width: fullWidth ? "100%" : "auto",
        }}
        rows={5}
      ></textarea>
    </Stack>
  );
}
