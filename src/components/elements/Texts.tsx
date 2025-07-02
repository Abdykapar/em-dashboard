import { Typography } from "@mui/material";
import React from "react";

export default function BaseText({ children }: { children?: React.ReactNode }) {
  return (
    <Typography
      sx={{ fontSize: "16px", lineHeight: "100%", letterSpacing: "0px" }}
      variant='body1'
    >
      {children}
    </Typography>
  );
}

export function BigText({ children }: { children?: React.ReactNode }) {
  return (
    <Typography
      sx={{ fontSize: "24px", lineHeight: "100%", letterSpacing: "0px" }}
      variant='body1'
    >
      {children}
    </Typography>
  );
}

export function BaseTitle({ children }: { children?: React.ReactNode }) {
  return (
    <Typography
      sx={{
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "0px",
        fontWeight: 500,
      }}
      variant='body1'
    >
      {children}
    </Typography>
  );
}

export function BaseText2({ children }: { children?: React.ReactNode }) {
  return (
    <Typography
      sx={{ fontSize: "12px", lineHeight: "100%", letterSpacing: "0px" }}
      variant='body2'
    >
      {children}
    </Typography>
  );
}
