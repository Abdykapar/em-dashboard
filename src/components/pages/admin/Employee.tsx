/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from "@/components/elements/forms/FormikForm";
import { create } from "@/services/auth.service";
import { Box, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useState } from "react";
import * as yup from "yup";
import UserForm from "./UserForm";
import RoleForm from "./RoleForm";
import EmailForm from "./EmailForm";

const schema = yup.object().shape({
  first_name: yup.string().required("Обязательное поле"),
  last_name: yup.string().required("Обязательное поле"),
  phone: yup.string().required("Обязательное поле"),
  email: yup.string().email("Неверный формат почты").required("Обязательное поле"),
  role: yup.string().required("Обязательное поле")
});

export default function Employee() {
  const [loading, setLoading] = useState(false);
  async function handleSubmit(data: any, { resetForm }: { resetForm: () => void }) {
    try {
      setLoading(true);
      await create(data);
      resetForm();
      enqueueSnackbar("Сотрудник успешно создан", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch {
      enqueueSnackbar("Ошибка при создание", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setLoading(false);
    }
  }
  return (
    <Box sx={{ display: "grid", gap: "1rem", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
      <FormikForm
        schema={schema}
        init={{
          first_name: "",
          last_name: "",
          phone: "",
          email: "",
          role: ""
        }}
        handleSubmit={(...props) => {
          console.log("props", ...props);
          handleSubmit(...props);
        }}
      >
        <Stack spacing={2}>
          <UserForm />
          <RoleForm />
          <EmailForm loading={loading} />
        </Stack>
      </FormikForm>
    </Box>
  );
}
