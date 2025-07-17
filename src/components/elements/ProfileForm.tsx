import React from "react";
import CardLayout from "../layouts/CardLayout";
import { Box, IconButton, Stack } from "@mui/material";
import ContainerTitle from "./ContainerTitle";
import UserEditIcon from "../icons/UserEditIcon";
import GalleryEdit from "../icons/GalleryEdit";
import TrashIcon from "../icons/TrashIcon";
import InputForm from "./forms/InputForm";
import PrimaryButton from "./buttons/Buttons";

export default function ProfileForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Профиль' Icon={<UserEditIcon />} />
        <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "flex-end" }}>
          <Box
            sx={{
              display: "flex",
              width: "160px",
              height: "180px",
              borderRadius: "8px",
              backgroundColor: "#AEADAD",
            }}
          ></Box>

          <Stack spacing={1}>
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
            <InputForm label='Имя:' fullWidth />
            <InputForm label='Фамилия:' fullWidth />
            <InputForm label='Должность:' fullWidth />
            <InputForm label='Номер:' fullWidth />
            <InputForm label='Почта:' fullWidth />

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <PrimaryButton label='Сохранить' />
            </Box>
          </Stack>
        </form>
      </Stack>
    </CardLayout>
  );
}
