import UploadFileForm from "@/components/elements/forms/UploadFileForm";
import MainLayout from "@/components/layouts/MainLayout";
import DocumentMenu from "@/components/pages/documents/DocumentMenu";
import DocumentsListCard from "@/components/pages/documents/DocumentsListCard";
import { Stack } from "@mui/material";
import React from "react";

export default function page() {
  return (
    <MainLayout>
      <Stack spacing={3}>
        <DocumentMenu />

        <UploadFileForm />
        <DocumentsListCard />
      </Stack>
    </MainLayout>
  );
}
