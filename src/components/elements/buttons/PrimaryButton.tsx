"use client";

import { Button, styled } from "@mui/material";
import React from "react";

const ButtonStyle = styled(Button)(({ theme, secondary }) => ({
  height: "40px",
  borderRadius: "8px",
  backgroundColor: secondary
    ? theme.palette.secondary.main
    : theme.palette.primary.main,
  color: secondary ? theme.palette.grey[300] : "#fff",
  fontSize: "16px",
  padding: "0 20px",
  lineHeight: "100%",
  fontWeight: 400,
  textTransform: "none",
  "&:hover": {
    backgroundColor: secondary
      ? theme.palette.secondary.dark
      : theme.palette.primary.dark,
  },
}));

export default function PrimaryButton({ label, ...props }: object) {
  return <ButtonStyle {...props}>{label}</ButtonStyle>;
}
