/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, {
  SecondaryButton,
} from "@/components/elements/buttons/Buttons";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import UploadImageForm from "@/components/elements/forms/UploadImageForm";
import TransitionModal from "@/components/elements/TransitionModal";
import CardLayout from "@/components/layouts/CardLayout";
import useHandleFiles from "@/hooks/useHandleFiles";
import { createApartment, updateApartment } from "@/services/apartment.service";
import SinglePageContext from "@/utils/context/SinglePageContext";
import { Box, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import { enqueueSnackbar } from "notistack";
import React, { useCallback, useContext, useMemo, useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  room: yup.string().required("Обязательное поле"),
  floor: yup.number().required("Обязательное поле"),
  price: yup.number().required("Обязательное поле"),
  number: yup.number().required("Обязательное поле"),
  entrance: yup.string().required("Обязательное поле"),
  block: yup.string().required("Обязательное поле"),
  area: yup.number().required("Обязательное поле"),
  building: yup.string().required("Обязательное поле"),
});

function FloorSelector({ buildings }: { buildings: any }) {
  const formik = useFormikContext();
  const { values }: any = formik ?? {};
  const floors = useMemo(() => {
    const options = [];
    const building = buildings?.find((b: any) => b.id === values?.building);
    if (building) {
      for (let i = 1; i <= building.floor_count; i++) {
        options.push({ label: i, value: i });
      }
    }

    console.log("topis", options);

    return options;
  }, [buildings, values?.building]);

  return <SelectForm label="Этаж" name="floor" options={floors} />;
}

export default function ApartmentCreateModal({
  openModal,
  setOpenModal,
  data,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
}) {
  const context = useContext(SinglePageContext);
  const { value } = context ?? {};
  const [image, setImage] = useState<File | null>(null);
  const { uploadFile } = useHandleFiles();

  const initData = useMemo(
    () => ({
      room: data?.room ?? "",
      floor: data?.floor ?? "",
      building: data?.building?.id ?? "",
      price: data?.price ?? "",
      number: data?.number ?? "",
      entrance: data?.entrance ?? "",
      block: data?.block ?? "",
      area: data?.area ?? "",
    }),
    [data]
  );

  const buildings = useMemo(
    () =>
      value?.buildings?.map((i: any) => ({ value: i.id, label: i.name })) ?? [],
    [value?.buildings]
  );

  const handleSubmit = (body: any, { resetForm }: any) => {
    if (data && data.id) {
      updateApartment(body, data.id)
        .then(() => {
          enqueueSnackbar("Квартира успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          });
          setOpenModal(false);
          resetForm();
          value?.fetchApartments(value?.apartmentParams);
        })
        .catch((err) =>
          enqueueSnackbar(err, {
            variant: "error",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
    } else
      createApartment(body)
        .then(() => {
          enqueueSnackbar("Квартира успешно создан", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          });
          setOpenModal(false);
          resetForm();
          value?.fetchApartments(value?.apartmentParams);
        })
        .catch((err) =>
          enqueueSnackbar(err, {
            variant: "error",
            anchorOrigin: { vertical: "top", horizontal: "right" },
          })
        );
  };

  const handleImage = useCallback(async (images: File[]) => {
    setImage(images[0]);
  }, []);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm
          schema={schema}
          init={initData}
          handleSubmit={(...props) => {
            console.log("props", ...props);
            handleSubmit(...props);
          }}
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
              }}
            >
              <UploadImageForm handleImage={handleImage} />

              <Stack spacing={2}>
                <InputForm
                  label="Комнат"
                  name="room"
                  inputProps={{ type: "number" }}
                />
                <FloorSelector buildings={value?.buildings ?? []} />

                <InputForm
                  label="Цена"
                  inputProps={{ type: "number" }}
                  name="price"
                />
                <InputForm label="Подъезд" name="entrance" />
              </Stack>
              <Stack spacing={2}>
                <SelectForm
                  label="Объект"
                  name="building"
                  options={buildings}
                />
                <InputForm
                  label="Номер квартиры"
                  name="number"
                  inputProps={{ type: "number" }}
                />
                <InputForm label="Блок" name="block" />
                <InputForm
                  label="кв2м"
                  name="area"
                  inputProps={{ type: "number" }}
                />
              </Stack>
            </Box>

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
              <SecondaryButton
                onClick={() => setOpenModal(false)}
                label="Отмена"
                sx={{ width: "150px" }}
              />
              {/* {data && (
                <RedButton
                  label="Удалить"
                  onClick={handleDelete}
                  sx={{ width: "150px" }}
                />
              )} */}
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
