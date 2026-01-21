/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, { SecondaryButton } from '@/components/elements/buttons/Buttons';
import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import TextAreaForm from '@/components/elements/forms/TextAreaForm';
import { BigText } from '@/components/elements/Texts';
import TransitionModal from '@/components/elements/TransitionModal';
import CardLayout from '@/components/layouts/CardLayout';
import { useApplicationList } from "@/hooks/service/useApplicationList";
import { createStaffRequest, updateStaffRequest } from "@/services/staff-request.service";
import { APPLICATION_STATUSES } from "@/utils/contstants";
import handleApiError from '@/utils/handleApiError';
import { Box, Stack } from '@mui/material';
import { enqueueSnackbar } from 'notistack';
import React, { useMemo, useState } from "react";
import * as yup from 'yup';

const schema = yup.object().shape({
  name: yup.string().required('Обязательное поле'),
  description: yup.string().required('Обязательное поле'),
  price: yup.number().required('Обязательное поле'),
  quantity: yup.number().required('Обязательное поле')
});

export default function ApplicationCreateModal({
  openModal,
  setOpenModal,
  data
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
}) {
  const [isLoading, setLoading] = useState(false);
  const { fetch } = useApplicationList(false);
  const initData = useMemo(
    () => ({
      name: data?.name ?? "",
      description: data?.description ?? "",
      price: data?.price ?? "",
      quantity: data?.quantity ?? ""
    }),
    [data]
  );

  const handleSubmit = async (body: any, { resetForm }: any) => {
    if (data && data.id) {
      setLoading(true);
      updateStaffRequest(body, data.id)
        .then(() => {
          enqueueSnackbar("Заявка успешно обновлена", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });
          setOpenModal(false);
          resetForm();
          fetch({ status: body.status });
        })
        .catch((err) => {
          handleApiError(err);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(true);
      createStaffRequest(body)
        .then(() => {
          enqueueSnackbar("Заявка успешно создан", {
            variant: "success",
            anchorOrigin: { vertical: "top", horizontal: "right" }
          });
          setOpenModal(false);
          resetForm();
          fetch({ status: APPLICATION_STATUSES.PENDING });
        })
        .catch((err) => {
          handleApiError(err);
        })
        .finally(() => setLoading(false));
    }
  };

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
            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <BigText>Заявка</BigText>
            </Box>
            <InputForm fullWidth label='Наименование:' name='name' />
            <TextAreaForm label='Описание:' name='description' />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem"
              }}
            >
              <InputForm label='Цена:' name='price' inputProps={{ type: "number" }} />
              <InputForm label='Количество:' name='quantity' inputProps={{ type: "number" }} />
            </Box>

            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                justifyContent: "flex-end",
                pt: "1rem"
              }}
            >
              <PrimaryButton disabled={isLoading} label='Отправить' sx={{ width: "150px" }} type='submit' />
              <SecondaryButton onClick={() => setOpenModal(false)} label='Отмена' sx={{ width: "150px" }} />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
