import { Button } from "@mui/material";
import React from "react";

export default function PrimaryButton({ label }: { label: string }) {
  return <Button>{label}</Button>;
}
