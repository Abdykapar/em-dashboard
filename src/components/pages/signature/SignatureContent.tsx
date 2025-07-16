import { Box } from "@mui/material";
import React from "react";
import SignatureListCard from "./SignatureListCard";
import SimplePDFViewer from "@/components/elements/pdf/SimplePDFViewer";

export default function SignatureContent() {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "1rem" }}>
      <SignatureListCard />

      <SimplePDFViewer />
    </Box>
  );
}
