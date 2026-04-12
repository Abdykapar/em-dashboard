import { Box } from "@mui/material";
import React from "react";
import SignatureListCard from "./SignatureListCard";
import SimplePDFViewer from "@/components/elements/pdf/SimplePDFViewer";
import { useMetaDataQuery } from "@/hooks/service/useMetaDataQuery";

export default function SignatureContent() {
  const { data } = useMetaDataQuery();
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "1rem" }}>
      <SignatureListCard />

      <SimplePDFViewer data={data} />
    </Box>
  );
}
