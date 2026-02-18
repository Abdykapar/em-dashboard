/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PrimaryButton from "@/components/elements/buttons/Buttons";
import BaseText from "@/components/elements/Texts";
import EyeSlashIcon from "@/components/icons/EyeSlashIcon";
import { confirmPassword } from "@/services/auth.service";
import { Alert, Box, Stack, useColorScheme } from "@mui/material";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { useParams, useRouter } from "next/navigation";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { enqueueSnackbar } from "notistack";
import { useLocalStorage } from "usehooks-ts";
import { useAppDispatch } from "@/store/hooks";
import {
  setCurrentUser,
  setUserModules,
  setUserRole,
} from "@/store/slices/userSlice";

const schema = yup.object({
  password: yup.string().required("Password is required"),
  repeat_password: yup
    .string()
    .required("Repeat password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

export default function SetPasswordForm() {
  const navigate = useRouter();
  const params = useParams();
  const [, , removeAuth] = useLocalStorage("auth", null);
  const [, , removeUser] = useLocalStorage("user", null);
  const dispatch = useAppDispatch();
  const { mode } = useColorScheme();

  const handleSubmit = (values: any) => {
    if (!params.token) {
      enqueueSnackbar("Erorr on submitting password", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      return;
    }
    confirmPassword({
      password: values.password,
      token: params?.token?.toString(),
    })
      .then(() => {
        removeAuth();
        removeUser();
        dispatch(setCurrentUser(null));
        dispatch(setUserModules([]));
        dispatch(setUserRole(null));
        navigate.push("/login");
      })
      .catch(() => {
        enqueueSnackbar("Erorr on submitting password", {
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
      <Formik
        initialValues={{ repeat_password: "", password: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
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
              <BaseText>Set your password</BaseText>
              <BaseInputForm
                fullWidth
                label="New password"
                placeholder="Enter new password"
                SuffixIcon={EyeSlashIcon}
                value={values.password}
                inputProps={{ type: "password" }}
                handleChange={handleChange}
                name="password"
              />

              <BaseInputForm
                fullWidth
                label="Repeat new password"
                placeholder="Repeat new password"
                SuffixIcon={EyeSlashIcon}
                value={values.repeat_password}
                inputProps={{ type: "password" }}
                handleChange={handleChange}
                name="repeat_password"
              />

              {errors.password && <Alert severity="error">{errors.password}</Alert>}
              {errors.repeat_password && <Alert severity="error">{errors.repeat_password}</Alert>}

              <PrimaryButton type="submit" label="Save password" />
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  );
}
