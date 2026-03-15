/* eslint-disable @typescript-eslint/no-explicit-any */
import InputForm from "@/components/elements/forms/InputForm";
import BaseText from "@/components/elements/Texts";
import CardLayout from "@/components/layouts/CardLayout";
import { Stack } from "@mui/material";
import React from "react";
import UserProfilePicture from "./UserProfilePicture";

export default function UserForm({
  url,
  setImage,
  imageId,
  user,
}: {
  url: string | null;
  setImage: (image: File | null) => void;
  imageId: string | null;
  user: any;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        <BaseText>Добавление нового сотрудника</BaseText>
        <UserProfilePicture
          url={url}
          setImage={setImage}
          imageId={imageId}
          removeProfilePicture={() => {
            setImage(null);
            user.profile_picture = null;
          }}
        />

        <Stack spacing={2} sx={{ width: { xs: "100%", md: "60%" } }}>
          <InputForm fullWidth label="Имя:" name="first_name" />
          <InputForm fullWidth label="Фамилия:" name="last_name" />
          <InputForm fullWidth label="Номер телефон:" name="phone" />
        </Stack>
      </Stack>
    </CardLayout>
  );
}
