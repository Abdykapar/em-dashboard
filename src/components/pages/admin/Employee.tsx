/* eslint-disable @typescript-eslint/no-explicit-any */
import FormikForm from "@/components/elements/forms/FormikForm";
import { create, generateEmail, updateUser } from "@/services/auth.service";
import { Box, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo, useState } from "react";
import * as yup from "yup";
import UserForm from "./UserForm";
import RoleForm from "./RoleForm";
import EmailForm from "./EmailForm";
import useHandleFiles from "@/hooks/useHandleFiles";

//TODO: need to refactor email validation
const schema = yup.object().shape({
  first_name: yup.string().required("Обязательное поле"),
  last_name: yup.string().required("Обязательное поле"),
  phone: yup.string().required("Обязательное поле"),
  loginType: yup.string(),
  username: yup.string().when("loginType", (loginType, schema) => {
    return loginType[0] === "withUsername" ? schema.required("Обязательное поле") : schema;
  }),
  password: yup.string(),
  email: yup.string().when("loginType", (loginType, schema) => {
    return loginType[0] === "withEmail"
      ? schema.email("Неверный формат почты").required("Обязательное поле")
      : schema;
  }),
  role: yup.string().required("Обязательное поле")
});

export default function Employee({ data: user }: { data?: any }) {
  const [image, setImage] = useState<File | null>(null);
  const [lastImage, setLastImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { uploadFile } = useHandleFiles();

  const url = useMemo(() => {
    if (lastImage) {
      return URL.createObjectURL(lastImage);
    } else if (user?.profile_picture?.file) {
      return user.profile_picture.file;
    }
    return null;
  }, [lastImage, user]);

  const initValues = useMemo(
    () =>
      user
        ? {
            first_name: user.first_name || "",
            last_name: user.last_name || "",
            phone: user.phone || "",
            email: user.email || "",
            role: user.role?.id || "",
            loginType: user?.username ? "withUsername" : "withEmail",
            username: user.username || ""
          }
        : {
            first_name: "",
            last_name: "",
            phone: "",
            email: "",
            role: "",
            loginType: "withEmail",
            username: ""
          },
    [user]
  );

  async function handleSubmit(data: any, { resetForm }: { resetForm: (nextState?: any) => void }) {
    try {
      setLoading(true);
      if (data?.loginType === "withUsername") {
        const { email } = await generateEmail();
        data.email = email;
      } else if (data?.loginType === "withEmail") {
        data.username = "";
      }
      if (image) {
        const res = await uploadFile(image);
        data.profile_picture = res?.id;
        user.profile_picture = res?.id;
        setImage(null);
      }
      if (user?.id) {
        const updatedUser = await updateUser(data, user.id);
        user = updatedUser;
        resetForm({
          values: {
            ...data,
            first_name: updatedUser.first_name || data.first_name || "",
            last_name: updatedUser.last_name || data.last_name || "",
            phone: updatedUser.phone || data.phone || "",
            email: updatedUser.email || data.email || "",
            role: updatedUser.role?.id || data.role || "",
            loginType: data.loginType
          }
        });
        enqueueSnackbar("Сотрудник успешно обновлен", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      } else {
        const updatedUser = await create(data);
        resetForm({
          values: {
            ...data,
            first_name: updatedUser.first_name || data.first_name || "",
            last_name: updatedUser.last_name || data.last_name || "",
            phone: updatedUser.phone || data.phone || "",
            email: updatedUser.email || data.email || "",
            role: updatedUser.role?.id || data.role || "",
            loginType: data.loginType
          }
        });
        enqueueSnackbar("Сотрудник успешно создан", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      }
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Что то пошло не так", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setLoading(false);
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
          <UserForm
            user={user}
            url={url}
            imageId={user?.profile_picture?.id || user?.profile_picture || null}
            setImage={(img) => {
              setLastImage(img);
              setImage(img);
            }}
          />
          <RoleForm />
          <EmailForm loading={loading} />
        </Stack>
      </FormikForm>
    </Box>
  );
}
