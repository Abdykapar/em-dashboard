/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { useSourceList } from "@/hooks/service/useSourceList";
import { createBuilding } from "@/services/building.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { Box, IconButton, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useContext, useMemo } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле"),
  data_source: yup.string().required("Обязательное поле"),
  floor_count: yup
    .number()
    .required("Обязательное поле")
    .positive("Must be a positive value"),
});

export default function ObjectCreateModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const { data } = useSourceList();
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};

  const options = useMemo(
    () => data.map((i) => ({ value: i.id, label: i.name })),
    [data]
  );

  const handleSubmit = (data: any, { resetForm }: any) => {
    createBuilding(data)
      .then(() => {
        enqueueSnackbar("Объект успешно создан", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
        setOpenModal(false);
        resetForm();
        value?.fetchBuildings();
      })
      .catch((err) =>
        enqueueSnackbar(err, {
          variant: "error",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        })
      );
  };
  return (
    <TransitionModal
      open={openModal}
      onClose={() => setOpenModal(false)}
      customStyle={{}}
    >
      <CardLayout>
        <FormikForm
          schema={schema}
          init={{
            name: "",
            data_source: "",
            floor_count: "",
          }}
          handleSubmit={(...props) => {
            console.log("props", ...props);
            handleSubmit(...props);
          }}
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                justifyContent: "space-between",
              }}
            >
              <BaseTitle>Новый объект</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <InputForm fullWidth label="Название объекта" name="name" />
            <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <SelectForm
                width="200px"
                label="Объекты из 1с:"
                name="data_source"
                options={options}
              />
              <InputForm
                fullWidth
                label="Этажей"
                name="floor_count"
                inputProps={{ type: "number" }}
              />
            </Box>

            {/* <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
              }}
            >
              <UploadImageForm />

              <Stack spacing={2}>
                <SelectForm label="Комнат" />
                <InputForm label="Цена" />
                <InputForm label="Подъезд" />
                <InputForm label="кв2м" />
              </Stack>
              <Stack spacing={2}>
                <SelectForm label="Этаж" />
                <InputForm label="Номер квартиры" />
                <InputForm label="Блок" />
                <SelectForm label="Объект" />
              </Stack>
            </Box> */}

            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
                pt: "1rem",
              }}
            >
              <PrimaryButton
                label="Сохранить"
                sx={{ width: "150px" }}
                type="submit"
              />
              {/* <SecondaryButton
                onClick={() => setOpenModal(false)}
                label="Отмена"
                sx={{ width: "150px" }}
              /> */}
              {/* <RedButton label="Удалить" sx={{ width: "150px" }} /> */}
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
