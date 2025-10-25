"use client";

import FormikForm from "@/components/elements/forms/FormikForm";
import MainLayout from "@/components/layouts/MainLayout";
import EmailForm from "@/components/pages/admin/EmailForm";
import RoleForm from "@/components/pages/admin/RoleForm";
import UserForm from "@/components/pages/admin/UserForm";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  firstName: yup.string().required("Обязательное поле"),
  lastName: yup.string().required("Обязательное поле"),
  phone: yup.string().required("Обязательное поле"),
  email: yup
    .string()
    .email("Неверный формат почты")
    .required("Обязательное поле"),
  role: yup.string().required("Обязательное поле"),
});

export default function page() {
  return (
    <Auth>
      <MainLayout>
        <Box
          sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
        >
          <FormikForm schema={schema} init={{}} handleSubmit={() => {}}>
            <Stack spacing={2}>
              <UserForm />
              <RoleForm />
              <EmailForm />
            </Stack>
          </FormikForm>
        </Box>
      </MainLayout>
    </Auth>
  );
}
