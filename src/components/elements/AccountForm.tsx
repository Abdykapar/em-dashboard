import React from "react";
import CardLayout from "../layouts/CardLayout";
import ContainerTitle from "./ContainerTitle";
import UserEditIcon from "../icons/UserEditIcon";
import { Box, Stack } from "@mui/material";
import InputForm from "./forms/InputForm";
import EyeIcon from "../icons/EyeIcon";
import PrimaryButton from "./buttons/Buttons";

export default function AccountForm() {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Аккаунт' Icon={<UserEditIcon />} />

        <Box sx={{ display: "flex", gap: "1rem" }}>
          <InputForm label='Логин:' fullWidth />
          <InputForm label='Пароль:' SuffixIcon={EyeIcon} fullWidth />
        </Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <PrimaryButton label='Сохранить' />
        </Box>
      </Stack>
    </CardLayout>
  );
}
