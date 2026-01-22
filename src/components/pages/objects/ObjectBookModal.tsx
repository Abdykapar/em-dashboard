/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import DatePickerForm from "@/components/elements/forms/DatePickerForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { reserveApartment } from "@/services/apartment.service";
import { Box, IconButton, Stack } from "@mui/material";
import moment from "moment";
import { enqueueSnackbar } from "notistack";
import React, { useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  reserved_comment: yup.string().required("Обязательное поле"),
  reserved_at: yup.string().required("Обязательное поле")
});

export default function ObjectBookModal({
  openModal,
  setOpenModal,
  data
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
}) {
  const [loading, setLoading] = useState(false);
  const handleSubmit = (body: any) => {
    const content = {
      ...body,
      reserved_at: moment(body.reserved_at).format("YYYY-MM-DD")
    };
    setLoading(true);
    reserveApartment(content, data.id)
      .then(() => {
        enqueueSnackbar("Квартира успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
    setOpenModal(false);
  };
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm
          schema={schema}
          init={{ reserved_comment: "", reserved_at: "" }}
          handleSubmit={handleSubmit}
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                justifyContent: "space-between"
              }}
            >
              <BaseTitle>Бронирование</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <TextAreaForm
                name='reserved_comment'
                fullWidth
                label='Комментарии:'
                placeholder='Напишите что нибудь'
              />
              <DatePickerForm name='reserved_at' />
            </Stack>

            <Box sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <PrimaryButton loading={loading} label='Забронировать' sx={{ width: "150px" }} type='submit' />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
