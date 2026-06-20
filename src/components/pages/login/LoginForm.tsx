/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import PrimaryButton from "@/components/elements/buttons/Buttons";
import EyeSlashIcon from "@/components/icons/EyeSlashIcon";
import SmsIcon from "@/components/icons/SmsIcon";
import { getCurrentUser, login } from "@/services/auth.service";
import { Box, Stack } from "@mui/material";
import { Formik } from "formik";
import React from "react";
import * as yup from "yup";
import { useLocalStorage } from "usehooks-ts";
import { useRouter } from "next/navigation";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import { getRoleModules } from "@/services/role.service";
import {
  ADMIN_LINKS,
  PERMISSION_MAINS,
  PERMISSIONS,
  PERMISSIONS_LINKS,
} from "@/utils/contstants";
import {
  setCurrentUser,
  setUserModules,
  setUserRole,
} from "@/store/slices/userSlice";
import { useAppDispatch } from "@/store/hooks";
import { enqueueSnackbar } from "notistack";
import { BaseText2 } from "@/components/elements/Texts";
import Link from "next/link";
import useThemeMode from "@/hooks/useThemeMode";

const schema = yup.object({
  email: yup.string().required("Email/Username is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginForm() {
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const { isDarkMode } = useThemeMode();

  const [, setAuth] = useLocalStorage<{ token: string; refresh: string }>(
    "auth",
    { token: "", refresh: "" },
  );
  const [, setUser] = useLocalStorage<{
    email: string;
    first_name: string;
    last_name: string;
  }>("user", { email: "", first_name: "", last_name: "" });

  const handleSubmit = (values: any) => {
    login(values.email, values.password)
      .then(async (response) => {
        setAuth(response);
        const user = await getCurrentUser();
        setUser(user);
        dispatch(setCurrentUser(user));

        if (user.is_owner) {
          navigate.push("/");
        } else if (user.is_administrator) {
          navigate.push(ADMIN_LINKS[0]);
        } else {
          const role = await getRoleModules(user.role.id);

          dispatch(setUserRole(role));

          const selectedModules = role.modules.filter((module) => {
            const allPermissions = [
              module.permissions.full,
              ...module.permissions.some,
            ];
            const mainPermissions = PERMISSION_MAINS[module.code_name] || [];
            return allPermissions.some(
              (permission) =>
                permission.value &&
                mainPermissions.includes(permission.codename),
            );
          });
          dispatch(setUserModules(selectedModules));

          const firstModule = role.modules[0];

          if (PERMISSIONS_LINKS[firstModule.code_name]) {
            if (
              firstModule?.permissions?.some?.some(
                (i) => i.codename === "manage_buildings",
              )
            ) {
              navigate.push(PERMISSIONS_LINKS[PERMISSIONS.OBJECTS]);
            } else if (
              firstModule?.permissions?.full?.codename === "full_clients_access"
            ) {
              navigate.push(PERMISSIONS_LINKS[PERMISSIONS.OWNER_CLIENTS]);
            } else navigate.push(PERMISSIONS_LINKS[firstModule.code_name]);
          }
        }
      })
      .catch((error) => {
        console.log("Login error:", error);
        const errorMessage = error.detail
          ? Object.values(error.detail).flat().join(" ")
          : "Login failed";
        enqueueSnackbar(errorMessage, {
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
              <div className="login__logo">
                {isDarkMode ? (
                  <img
                    src="/logo-2.png"
                    alt="Nurkeldi Kurulush"
                    width={216}
                    height={72}
                  />
                ) : (
                  <img
                    src="/logo.png"
                    alt="Nurkeldi Kurulush"
                    width={216}
                    height={72}
                  />
                )}
              </div>
              <BaseInputForm
                fullWidth
                label="E-mail"
                placeholder="anadearmas@gmail.com"
                SuffixIcon={SmsIcon}
                value={values.email}
                handleChange={handleChange}
                name="email"
              />
              <BaseInputForm
                fullWidth
                label="Password"
                placeholder="Enter your password"
                SuffixIcon={EyeSlashIcon}
                value={values.password}
                inputProps={{ type: passwordVisible ? "text" : "password" }}
                handleChange={handleChange}
                name="password"
                handleSuffixClick={() => setPasswordVisible(!passwordVisible)}
              />

              <PrimaryButton type="submit" label="Log in" />

              <BaseText2>
                Did you forget your password?{" "}
                <Link href="/reset-password" className="reset-password">
                  Reset your Password
                </Link>
              </BaseText2>
            </Stack>
          </form>
        )}
      </Formik>
    </Box>
  );
}
