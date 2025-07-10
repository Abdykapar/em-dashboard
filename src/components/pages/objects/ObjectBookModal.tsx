import PrimaryButton from "@/components/elements/buttons/Buttons";
import DatePickerForm from "@/components/elements/forms/DatePickerForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Fab, IconButton, Stack } from "@mui/material";
import React from "react";

export default function ObjectBookModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenModal(false);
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
                justifyContent: "space-between",
              }}
            >
              <BaseTitle>Бронирование</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <TextAreaForm
                fullWidth
                label='Комментарии:'
                placeholder='Напишите что нибудь'
              />
              <DatePickerForm />
            </Stack>

            <Box
              sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}
            >
              <PrimaryButton
                label='Забронировать'
                sx={{ width: "150px" }}
                type='submit'
              />
            </Box>
          </Stack>
        </form>
      </CardLayout>
    </TransitionModal>
  );
}
