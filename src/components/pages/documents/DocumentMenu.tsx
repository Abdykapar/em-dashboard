/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PrimaryButton from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useMemo } from "react";
import DocumentTabs from "./DocumentTabs";
import { Edit2 } from "lucide-react";
import DocumentCreateLabel from "../objects/DocumentCreateLabel";
import DocumentLabels from "../objects/DocumentLabels";
import useModalHook from "@/hooks/useModalHook";
import { usePaperCategoriesList } from "@/hooks/service/usePaperCategoriesList";

export default function DocumentMenu({ setSelectedTab }: { setSelectedTab: (tab: any) => void }) {
  const [openModal, setOpenModal] = React.useState(false);
  const { data, fetch: fetchLabels } = usePaperCategoriesList();

  const { setOpen, Modal: LabelCreateModal } = useModalHook(DocumentCreateLabel);
  const { setOpen: openLabels, Modal: LabelsModal } = useModalHook(DocumentLabels);

  const tabs = useMemo(() => data?.map((t: any) => ({ name: t.name, value: t.id, ...t })), [data]);

  const handleAddDocument = () => {
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenModal(false);
  };

  return (
    <>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        {tabs?.length ? (
          <IconButton onClick={() => openLabels(true)}>
            <Edit2 style={{ width: "20px", height: "20px" }} color="var(--mui-palette-grey-300)" />
          </IconButton>
        ) : null}
        <IconButton onClick={handleAddDocument}>
          <AddSquareIcon />
        </IconButton>
        <DocumentTabs setTab={setSelectedTab} tabs={tabs} />
      </Box>
      <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
        <CardLayout>
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  justifyContent: "space-between"
                }}
              >
                <BaseTitle>Новый вкладка </BaseTitle>

                <IconButton onClick={() => setOpenModal(false)}>
                  <CloseSquare />
                </IconButton>
              </Box>

              <InputForm fullWidth label="Наименование вкладки" />

              <PrimaryButton label="Сохранить" sx={{ width: "150px" }} type="submit" />
            </Stack>
          </form>
        </CardLayout>
      </TransitionModal>

      <LabelCreateModal fetchLabels={fetchLabels} />
      <LabelsModal fetchLabels={fetchLabels} />
    </>
  );
}
