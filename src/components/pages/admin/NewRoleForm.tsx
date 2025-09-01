import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import AdminIcon from "@/components/icons/AdminIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function NewRoleForm() {
  return (
    <CardLayout>
      <form style={{ width: "100%" }}>
        <Stack spacing={2}>
          <ContainerTitle
            title="Новый Роль"
            Icon={<AdminIcon color="var(--mui-palette-primary-main)" />}
          />

          <InputForm label="Наименование" fullWidth />

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <PrimaryButton label="Добавить" sx={{ maxWidth: "150px" }} />
          </Box>
        </Stack>
      </form>
    </CardLayout>
  );
}
