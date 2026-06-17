/* eslint-disable @typescript-eslint/no-explicit-any */
import { GreenButton } from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import RadioForm from "@/components/elements/forms/RadioForm";
import { BaseTitle } from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import React from "react";
import { Sparkles } from "lucide-react";
import { generateUsername } from "@/services/auth.service";
import { enqueueSnackbar } from "notistack";
import randomize from "randomatic";

const options = [
  { title: "Генерация логина", key: "withUsername" },
  { title: "Почта", key: "withEmail" },
];

function LoginForm() {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();

  const handleGenerateUsername = async () => {
    try {
      const res = await generateUsername();
      setFieldValue("username", res.username);
    } catch {
      enqueueSnackbar("Ошибка при генерации имени пользователя.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  };

  const handleGeneratePassword = () => {
    setFieldValue("password", randomize("Aa0", 8));
  };

  return (
    <Stack spacing={2} sx={{ width: "100%" }}>
      <BaseInputForm
        fullWidth
        label="Логин:"
        name="username"
        value={values.username ?? ""}
        handleChange={(e) => setFieldValue("username", e.target.value)}
        SuffixIcon={() => (
          <Sparkles color="var(--mui-palette-warning-main)" width={18} height={18} />
        )}
        handleSuffixClick={handleGenerateUsername}
      />
      <BaseInputForm
        fullWidth
        label="Пароль:"
        name="password"
        value={values.password ?? ""}
        handleChange={(e) => setFieldValue("password", e.target.value)}
        SuffixIcon={() => (
          <Sparkles color="var(--mui-palette-warning-main)" width={18} height={18} />
        )}
        handleSuffixClick={handleGeneratePassword}
      />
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
            width: "100%",
          }}
        >
          {loginType === "withUsername" ? (
            <LoginForm />
          ) : (
            <InputForm label="Почта:" fullWidth name="email" />
          )}
        </Box>
        <GreenButton
          loading={loading}
          type="submit"
          sx={{ width: "150px" }}
          label="Сохранить"
        />
      </Stack>
    </CardLayout>
  );
}
