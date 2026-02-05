/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from "@/components/elements/forms/FormikForm";
import { create, updateUser } from "@/services/auth.service";
import { Box, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo, useState } from "react";
import * as yup from "yup";
import UserForm from "./UserForm";
import RoleForm from "./RoleForm";
import EmailForm from "./EmailForm";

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

export default function Employee({
  data: user,
  onClose,
}: {
  data?: any;
  onClose?: () => void;
}) {
  console.log("user", user);
  const [loading, setLoading] = useState(false);
  const initValues = useMemo(
    () =>
      user
        ? {
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            phone: user.phone || "",
            email: user.email || "",
            role: user.role?.id || "",
          }
        : {
            first_name: "",
            last_name: "",
            phone: "",
            email: "",
            role: "",
          },
    [user]
  );

  async function handleSubmit(
    data: any,
    { resetForm }: { resetForm: () => void }
  ) {
    if (user?.id) {
      try {
        setLoading(true);
        await updateUser(data, user.id);
        resetForm();
        enqueueSnackbar("Сотрудник успешно обновлен", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
        onClose?.();
      } catch (error: any) {
        enqueueSnackbar("Ошибка при обновлении", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } finally {
        setLoading(false);
      }
    } else {
      try {
        setLoading(true);
        await create(data);
        resetForm();
        enqueueSnackbar("Сотрудник успешно создан", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } catch {
        enqueueSnackbar("Ошибка при создание", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } finally {
        setLoading(false);
      }
    }
  }
  return (
    <Box
      sx={{
        display: "grid",
        gap: "1rem",
        width: { xs: "90vw", sm: "400px", md: "500px" },
      }}
    >
      <FormikForm
        schema={schema}
        init={initValues}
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
