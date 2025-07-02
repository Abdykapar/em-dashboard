import PrimaryButton, {
  RedButton,
  SecondaryButton,
} from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import UploadImageForm from "@/components/elements/forms/UploadImageForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function ObjectCreateModal({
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
              <BaseTitle>Новый объект</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <InputForm fullWidth label='Название объекта' />
              <InputForm fullWidth label='Этажей' />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
              }}
            >
              <UploadImageForm />

              <Stack spacing={2}>
                <SelectForm label='Комнат' />
                <InputForm label='Цена' />
                <InputForm label='Подъезд' />
                <InputForm label='кв2м' />
              </Stack>
              <Stack spacing={2}>
                <SelectForm label='Этаж' />
                <InputForm label='Номер квартиры' />
                <InputForm label='Блок' />
                <SelectForm label='Объект' />
              </Stack>
            </Box>

            <Box
              sx={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}
            >
              <PrimaryButton
                label='Сохранить'
                sx={{ width: "150px" }}
                type='submit'
              />
              <SecondaryButton
                onClick={() => setOpenModal(false)}
                label='Отмена'
                sx={{ width: "150px" }}
              />
              <RedButton label='Удалить' sx={{ width: "150px" }} />
            </Box>
          </Stack>
        </form>
      </CardLayout>
    </TransitionModal>
  );
}
