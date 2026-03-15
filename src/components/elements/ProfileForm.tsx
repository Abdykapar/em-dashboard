/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useMemo } from "react";
import CardLayout from "../layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import ContainerTitle from "./ContainerTitle";
import UserEditIcon from "../icons/UserEditIcon";
import InputForm from "./forms/InputForm";
import PrimaryButton from "./buttons/Buttons";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import FormikForm from "./forms/FormikForm";
import * as yup from "yup";
import { getCurrentUser, LoginUser, updateMe } from "@/services/auth.service";
import { enqueueSnackbar } from "notistack";
import UserProfilePicture from "../pages/admin/UserProfilePicture";
import useHandleFiles from "@/hooks/useHandleFiles";
import { useLocalStorage } from "usehooks-ts";
import { setCurrentUser } from "@/store/slices/userSlice";

export default function ProfileForm() {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [isLoading, setIsLoading] = React.useState(false);
  const [image, setImage] = React.useState<File | null>(null);
  const [lastImage, setLastImage] = React.useState<File | null>(null);
  const dispatch = useAppDispatch();
  const [, setUser] = useLocalStorage<LoginUser>("user", {} as LoginUser);

  const schema = useMemo(() => {
    return yup.object().shape({
      first_name: yup.string().required("Обязательное поле"),
      last_name: yup.string().required("Обязательное поле"),
      phone: yup.string().required("Обязательное поле"),
      email: yup.string().email("Неверный формат почты").required("Обязательное поле"),
      role: currentUser?.is_owner ? yup.string().nullable() : yup.string().required("Обязательное поле")
    });
  }, [currentUser?.is_owner]);

  const { uploadFile } = useHandleFiles();

  const fetchUser = async () => {
    try {
      const user = await getCurrentUser();
      setUser(user);
      dispatch(setCurrentUser(user));
      console.log(user);
    } catch (err) {
      console.log(err);
    }
  };

  const url = useMemo(() => {
    if (lastImage) {
      return URL.createObjectURL(lastImage);
    } else if (currentUser?.profile_picture?.file) {
      return currentUser.profile_picture.file;
    }
    return null;
  }, [lastImage, currentUser]);

  const initValues = useMemo(
    () => ({
      first_name: currentUser?.first_name || "",
      last_name: currentUser?.last_name || "",
      phone: currentUser?.phone || "",
      email: currentUser?.email || "",
      role: currentUser?.role?.name || ""
    }),
    [currentUser]
  );

  const handleSubmit = async (data: any) => {
    try {
      setIsLoading(true);
      if (image) {
        const res = await uploadFile(image);
        data.profile_picture = res.id;
        setImage(null);
      }
      await updateMe(data);
      fetchUser();
      enqueueSnackbar("Профиль успешно обновлен", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении профиля", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const removeProfilePicture = useCallback(() => {
    if (!currentUser) return;
    dispatch(setCurrentUser({ ...currentUser, profile_picture: null } as any));
    setUser({ ...currentUser, profile_picture: null });
  }, [currentUser, dispatch, setUser]);


  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Профиль" Icon={<UserEditIcon />} />
        <UserProfilePicture
          url={url}
          setImage={(img) => {
            setImage(img);
            setLastImage(img);
          }}
          imageId={currentUser?.profile_picture?.id ?? null}
          removeProfilePicture={removeProfilePicture}
        />

        <FormikForm schema={schema} init={initValues} handleSubmit={handleSubmit}>
          <Stack spacing={2}>
            <InputForm label="Имя:" fullWidth name="first_name" />
            <InputForm label="Фамилия:" fullWidth name="last_name" />
            <InputForm label="Номер:" fullWidth name="phone" />
            <InputForm inputProps={{ disabled: true }} label="Почта:" fullWidth name="email" />
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <PrimaryButton loading={isLoading} disabled={isLoading} type="submit" label="Сохранить" />
            </Box>
          </Stack>
        </FormikForm>
      </Stack>
    </CardLayout>
  );
}
