import PrimaryButton from "@/components/elements/buttons/Buttons";
import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { create } from "@/services/notepad.service";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function NoteBookFormModal({
  openModal,
  setOpenModal,
  refetch,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  refetch?: () => void;
}) {
  const [comment, setComment] = React.useState<string>("");
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    create({ description: comment })
      .then(() => {
        setComment("");
        setOpenModal(false);
        refetch?.();
      })
      .finally(() => setLoading(false));
  };
  return (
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
              <BaseTitle>Новая заметка</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <BaseTextAreaForm
                fullWidth
                label='Комментарии:'
                placeholder='Напишите что нибудь'
                value={comment}
                onChange={(event) => setComment(event.target.value)}
              />
            </Stack>

            <Box sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <PrimaryButton loading={loading} label='Сохранить' sx={{ width: "150px" }} type='submit' />
            </Box>
          </Stack>
        </form>
      </CardLayout>
    </TransitionModal>
  );
}
