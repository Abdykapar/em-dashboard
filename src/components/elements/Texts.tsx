import { Typography } from "@mui/material";
import React from "react";

export default function BaseText({
  children,
  cssClass,
  sxStyle,
  props,
}: {
  children?: React.ReactNode;
  cssClass?: string;
  sxStyle?: object;
  props?: React.HTMLProps<HTMLParagraphElement>;
}) {
  return (
    <Typography
      sx={{
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "0px",
        ...sxStyle,
      }}
      variant='body1'
      className={cssClass}
      {...props}
    >
      {children}
    </Typography>
  );
}

export function BigText({
  color,
  children,
}: {
  color?: string;
  children?: React.ReactNode;
}) {
  return (
    <Typography
      sx={{
        fontSize: "24px",
        lineHeight: "100%",
        letterSpacing: "0px",
        color,
      }}
      variant='body1'
    >
      {children}
    </Typography>
  );
}

export function BaseTitle({
  children,
  sxStyle,
}: {
  children?: React.ReactNode;
  sxStyle?: object;
}) {
  return (
    <Typography
      sx={{
        fontSize: "16px",
        lineHeight: "100%",
        letterSpacing: "0px",
        fontWeight: 500,
        ...sxStyle,
      }}
      variant='body1'
    >
      {children}
    </Typography>
  );
}

export function BaseText2({
  children,
  sxStyle,
}: {
  children?: React.ReactNode;
  sxStyle?: object;
}) {
  return (
    <Typography
      sx={{
        fontSize: "12px",
        lineHeight: "100%",
        letterSpacing: "0px",
        ...sxStyle,
      }}
      variant='body2'
    >
      {children}
    </Typography>
  );
}
export function BaseTextSmall({ children }: { children?: React.ReactNode }) {
  return (
    <Typography
      sx={{ fontSize: "10px", lineHeight: "100%", letterSpacing: "0px" }}
      variant='body2'
    >
      {children}
    </Typography>
  );
}
