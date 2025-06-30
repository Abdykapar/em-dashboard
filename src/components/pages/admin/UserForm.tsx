import { GreenButton } from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";

export default function UserForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseText>Добавление нового сотрудника</BaseText>
        <Box sx={{ display: "flex", alignItems: "flex-end", gap: "0.4rem" }}>
          <Box
            sx={{
              width: "166px",
              height: "172px",
              background: "#AEADAD",
              borderRadius: "8px",
            }}
          ></Box>
          <Stack>
            <IconButton>
              <GalleryEdit />
            </IconButton>
            <IconButton>
              <TrashIcon />
            </IconButton>
          </Stack>
        </Box>

        <form>
          <Stack spacing={2}>
            <InputForm label='Имя:' />
            <InputForm label='Фамилия:' />
            <InputForm label='Номер телефон:' />
            <GreenButton sx={{ width: "150px" }} label='Сохранить' />
          </Stack>
        </form>
      </Stack>
    </CardLayout>
  );
}
