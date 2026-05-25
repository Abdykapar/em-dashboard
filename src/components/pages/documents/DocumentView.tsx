import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import DocumentTabs from "./DocumentTabs";
import DocumentsListCard from "./DocumentsListCard";
import TwotoneFrame from "@/components/icons/TwotoneFrame";
import TwotonePrintIcon from "@/components/icons/TwotonePrintIcon";
import TwotoneDocumentCopyIcon from "@/components/icons/TwotoneDocumentCopyIcon";

export default function DocumentView() {
  const Actions = () => {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          justifyContent: "flex-end",
        }}
      >
        <IconButton>
          <TwotoneFrame />
        </IconButton>
        <IconButton>
          <TwotonePrintIcon />
        </IconButton>
        <IconButton>
          <TwotoneDocumentCopyIcon />
        </IconButton>
      </Box>
    );
  };
  return (
    <Stack spacing={3}>
      <DocumentTabs tabs={[]} setTab={() => {}} />

      <DocumentsListCard data={null} searchable Actions={<Actions />} />
    </Stack>
  );
}
