import { GreenButton } from "@/components/elements/buttons/Buttons";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import CopyrightIcon from "@/components/icons/CopyrightIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { createMetaData } from "@/services/metadata.service";
import { useAppSelector } from "@/store/hooks";
import { isOwner } from "@/store/slices/userSlice";
import { Box, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useCallback } from "react";

export default function DirectorNameForm() {
  const [name, setName] = React.useState("");
  const isSuperUser = useAppSelector(isOwner);
  const handleSave = useCallback(async () => {
    try {
      if (!name.trim()) {
        enqueueSnackbar("Поле не может быть пустым", {
          variant: "warning",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
        return;
      }
      await createMetaData({ director_signature_name: name });
      enqueueSnackbar("ФИО директора успешно обновлено", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Что-то пошло не так.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    }
  }, [name]);

  if (!isSuperUser) return "";

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="ФИО директора" Icon={<CopyrightIcon />} />

        <BaseInputForm
          handleChange={(event) => {
            setName(event.target.value);
            console.log("setting name", event.target.value);
          }}
          label="ФИО директора"
          fullWidth
          name="director_name"
          value={name}
        />

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <GreenButton
            onClick={handleSave}
            label="Сохранить"
            sx={{ maxWidth: "150px" }}
          />
        </Box>
      </Stack>
    </CardLayout>
  );
}
