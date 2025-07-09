import UploadFileForm from "@/components/elements/forms/UploadFileForm";
import TrashIcon from "@/components/icons/TrashIcon";
import MainLayout from "@/components/layouts/MainLayout";
import DocumentMenu from "@/components/pages/documents/DocumentMenu";
import DocumentsListCard from "@/components/pages/documents/DocumentsListCard";
import DocumentView from "@/components/pages/documents/DocumentView";
import { IconButton, Stack } from "@mui/material";
import React from "react";

export default function page() {
    const onlyView = true;
    const Actions = () => {
      return (
        <IconButton>
          <TrashIcon />
        </IconButton>
      );
    };
  return (
    <MainLayout>
      {onlyView ? (
        <DocumentView />
      ) : (
        <Stack spacing={3}>
          <DocumentMenu />

          <UploadFileForm />
          <DocumentsListCard Actions={<Actions />} />
        </Stack>
      )}
    </MainLayout>
  );
}
