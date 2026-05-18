/* eslint-disable @typescript-eslint/no-explicit-any */
import { GreenButton } from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import RadioForm from "@/components/elements/forms/RadioForm";
import { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";

const options = [
  { title: "Генерация логина", key: "withUsername" },
  { title: "Почта", key: "withEmail" }
];

function LoginForm() {
  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <InputForm label="Логин:" fullWidth name="username" />
      <InputForm label="Пароль:" fullWidth name="password" />
    </Stack>
  );
}

export default function EmailForm({ loading }: { loading: boolean }) {
  const { values } = useFormikContext<Record<string, any>>() || {};

  const loginType = values?.loginType || options[0].key;
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseTitle>Выберите способ:</BaseTitle>
        <Box>
          <RadioForm
            name="loginType"
            options={options}
            sx={{ display: "flex", gap: "2rem", flexDirection: "row" }}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: "1rem",
            alignItems: "flex-end",
            width: "100%"
          }}
        >
          {loginType === "withUsername" ? <LoginForm /> : <InputForm label="Почта:" fullWidth name="email" />}
        </Box>
        <GreenButton loading={loading} type="submit" sx={{ width: "150px" }} label="Сохранить" />
      </Stack>
    </CardLayout>
  );
}
