/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PrimaryButton from "@/components/elements/buttons/Buttons";
import { reset } from "@/services/auth.service";
import { Alert, Box, Stack, useColorScheme } from "@mui/material";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { enqueueSnackbar } from "notistack";
import SmsIcon from "@/components/icons/SmsIcon";

const schema = yup.object({
  email: yup.string().required("Email is required"),
});

export default function EmailResetPassword() {
  const { mode } = useColorScheme();
  const handleSubmit = (values: any) => {
    reset(values.email)
      .then(() => {
        enqueueSnackbar("Email sent into your inbox", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      })
      .catch(() => {
        enqueueSnackbar("Error on submitting password", {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      });
  };
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "auto",
        height: "100vh",
        width: "100%",
        padding: "24px",
        background: "var(--mui-palette-background-default)"
      }}
    >
      <Formik initialValues={{ email: "" }} validationSchema={schema} onSubmit={handleSubmit}>
        {({ values, handleSubmit, handleChange, errors }) => (
          <form className="login-form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <div className="login__logo">
                {mode === "dark" ? (
                  <img src="/logo-2.png" alt="Nurkeldi Kurulush" width={216} height={72} />
                ) : (
                  <img src="/logo.png" alt="Nurkeldi Kurulush" width={216} height={72} />
                )}
              </div>
              <BaseInputForm
                fullWidth
                label="E-mail"
                SuffixIcon={SmsIcon}
                value={values.email}
                placeholder="anadearmas@gmail.com"
                handleChange={handleChange}
                name="email"
              />

              {errors.email && <Alert severity="error">{errors.email}</Alert>}
              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <PrimaryButton type="submit" label="Reset password" />
              </Box>
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  );
}
