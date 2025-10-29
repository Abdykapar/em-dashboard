/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import AdminIcon from "@/components/icons/AdminIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";
import * as yup from "yup";

const schema = {
  role_name: yup.string().required("Наименование роли обязательно"),
};

export default function NewRoleForm() {
  const handleSubmit = (data: Record<string, any>) => {
    console.log("New Role Data:", data);
  };
  return (
    <CardLayout>
      <FormikForm
        init={{ new_role: "" }}
        schema={schema}
        handleSubmit={handleSubmit}
      >
        <Stack spacing={2}>
          <ContainerTitle
            title="Новый Роль"
            Icon={<AdminIcon color="var(--mui-palette-primary-main)" />}
          />

          <InputForm label="Наименование" fullWidth name="new_role" />

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <PrimaryButton label="Добавить" sx={{ maxWidth: "150px" }} />
          </Box>
        </Stack>
      </FormikForm>
    </CardLayout>
  );
}
