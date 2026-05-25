/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import ConfirmModal from "@/components/elements/ConfirmModal";
import UploadFileForm from "@/components/elements/forms/UploadFileForm";
import TrashIcon from "@/components/icons/TrashIcon";
import MainLayout from "@/components/layouts/MainLayout";
import DocumentMenu from "@/components/pages/documents/DocumentMenu";
import DocumentsListCard from "@/components/pages/documents/DocumentsListCard";
import { usePapersList } from "@/hooks/service/usePapersList";
import { deletePaper } from "@/services/papers.service";
import Auth from "@/utils/Auth";
import { IconButton, Stack } from "@mui/material";
import React, { useState } from "react";

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <DocumentPage />
      </MainLayout>
    </Auth>
  );
}

export function DocumentPage() {
  const [tab, setTab] = useState(null);
  const { data, fetch } = usePapersList(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [current, setCurrent] = React.useState<any>(null);
  const [loading, setLoading] = useState(false);
  const Actions = ({ item }: { item: any }) => {
    return (
      <IconButton
        loading={loading}
        onClick={() => {
          setCurrent(item);
          setConfirmOpen(true);
        }}
      >
        <TrashIcon />
      </IconButton>
    );
  };

  function onDelete() {
    if (current?.id) {
      setLoading(true);
      deletePaper(current?.id)
        .then(() => {
          fetch();
          setConfirmOpen(false);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }

  return (
    <Stack spacing={3}>
      <DocumentMenu setSelectedTab={setTab} />

      <UploadFileForm fetch={fetch} tab={tab} />
      <DocumentsListCard data={data} Actions={(props: any) => <Actions {...props} />} />

      {confirmOpen && (
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={onDelete}
          question="Вы уверены?"
          description="Вы действительно хотите удалить?"
        />
      )}
    </Stack>
  );
}
