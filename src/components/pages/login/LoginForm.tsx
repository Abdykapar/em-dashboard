/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PrimaryButton from "@/components/elements/buttons/Buttons";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseText2 } from "@/components/elements/Texts";
import EyeSlashIcon from "@/components/icons/EyeSlashIcon";
import SmsIcon from "@/components/icons/SmsIcon";
import { getCurrentUser, login } from "@/services/auth.service";
import { Box, Stack } from "@mui/material";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { useLocalStorage } from "usehooks-ts";
import { useRouter } from "next/navigation";

const schema = yup.object({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginForm() {
  const navigate = useRouter();
  const [, setAuth] = useLocalStorage<{ token: string; refresh: string }>(
    "auth",
    { token: "", refresh: "" }
  );
  const [, setUser] = useLocalStorage<{
    email: string;
    first_name: string;
    last_name: string;
  }>("user", { email: "", first_name: "", last_name: "" });
  const handleSubmit = (values: any) => {
    console.log("Form submitted:", values);
    login(values.email, values.password)
      .then(async (response) => {
        setAuth(response);
        const user = await getCurrentUser();
        setUser(user);

        if (user.is_owner) {
          navigate.push("/");
        }
      })
      .catch((error) => {
        console.error("Login failed:", error);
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
        background: "var(--mui-palette-background-default)",
      }}
    >
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleSubmit,
          handleChange,
          /* and other goodies */
        }) => (
          <form className="login-form" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <div className="login__logo">EM16</div>
              <InputForm
                fullWidth
                label="E-mail"
                placeholder="anadearmas@gmail.com"
                SuffixIcon={SmsIcon}
                value={values.email}
                handleChange={handleChange}
                name="email"
              />
              <InputForm
                fullWidth
                label="Password"
                placeholder="Enter your password"
                SuffixIcon={EyeSlashIcon}
                value={values.password}
                inputProps={{ type: "password" }}
                handleChange={handleChange}
                name="password"
              />

              <PrimaryButton type="submit" label="Log in" />

              <BaseText2>
                Did you forget your password?{" "}
                <a href="#" className="reset-password">
                  Reset your Password
                </a>
              </BaseText2>
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  );
}
