"use client";

import PrimaryButton, {
  TextButton,
} from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import AddSquareIcon from "@/components/icons/AddSquareIcon";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function DocumentMenu() {
  const [openModal, setOpenModal] = React.useState(false);
  const handleAddDocument = () => {
    setOpenModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenModal(false);
  };

  return (
    <>
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <IconButton onClick={handleAddDocument}>
          <AddSquareIcon />
        </IconButton>
        <PrimaryButton label='Док Компании' />
        <TextButton label='Для клиентов' />
        <TextButton label='Алинур 3' />
        <TextButton label='Эверест' />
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
                  justifyContent: "space-between",
                }}
              >
                <BaseTitle>Новый вкладка </BaseTitle>

                <IconButton onClick={() => setOpenModal(false)}>
                  <CloseSquare />
                </IconButton>
              </Box>

              <InputForm fullWidth label='Наименование вкладки' />

              <PrimaryButton
                label='Сохранить'
                sx={{ width: "150px" }}
                type='submit'
              />
            </Stack>
          </form>
        </CardLayout>
      </TransitionModal>
    </>
  );
}
