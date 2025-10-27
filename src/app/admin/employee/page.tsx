/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import FormikForm from "@/components/elements/forms/FormikForm";
import MainLayout from "@/components/layouts/MainLayout";
import EmailForm from "@/components/pages/admin/EmailForm";
import RoleForm from "@/components/pages/admin/RoleForm";
import UserForm from "@/components/pages/admin/UserForm";
import { create } from "@/services/auth.service";
import Auth from "@/utils/Auth";
import { Box, Stack } from "@mui/material";
import React, { useCallback } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  first_name: yup.string().required("Обязательное поле"),
  last_name: yup.string().required("Обязательное поле"),
  phone: yup.string().required("Обязательное поле"),
  email: yup
    .string()
    .email("Неверный формат почты")
    .required("Обязательное поле"),
  role: yup.string().required("Обязательное поле"),
});

export default function page() {
  function handleSubmit(data: any) {
    create(data).then((res) => {
      console.log("User created", res);
    });
  }

  return (
    <Auth>
      <MainLayout>
        <Box
          sx={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
        >
          <FormikForm
            schema={schema}
            init={{}}
            handleSubmit={(data) => {
              handleSubmit(data);
            }}
          >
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
