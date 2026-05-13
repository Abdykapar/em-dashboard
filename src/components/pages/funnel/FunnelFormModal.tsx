/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, {
  GreyOutlineButton,
} from "@/components/elements/buttons/Buttons";
import CommentsSection from "@/components/elements/CommentsSection";
import DateTimePickerForm from "@/components/elements/forms/DateTimePicker";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import TransitionModal from "@/components/elements/TransitionModal";
import CardLayout from "@/components/layouts/CardLayout";
import {
  createSalesFunnel,
  updateSalesFunnel,
} from "@/services/sales-funnels.service";
import { useAppSelector } from "@/store/hooks";
import { FUNNEL_STATUSES, FUNNEL_STATUSES_LABELS } from "@/utils/contstants";
import { Box, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo } from "react";
import * as yup from "yup";

const schema = yup.object({
  full_name: yup.string().required("ФИО обязательно"),
  description: yup.string().required("Краткое описание обязательно"),
  phone_number: yup.string().required("Номер телефона обязателен"),
  status: yup.string().default(FUNNEL_STATUSES.NEW_CLIENT),
  remind_at: yup.date().nullable(),
});

export default function FunnelFormModal({
  openModal,
  setOpenModal,
  data,
  fetch,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  fetch?: () => void;
}) {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const handleSubmit = async (values: any) => {
    try {
      if (data?.id) {
        await updateSalesFunnel(values, data.id);
        enqueueSnackbar("Успешно обновлено", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } else {
        await createSalesFunnel(values);
        enqueueSnackbar("Успешно сохранено", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      }
      setOpenModal(false);
      fetch?.();
    } catch (error) {
      console.error("Error saving funnel:", error);
    } finally {
    }
  };

  const options = Object.values(FUNNEL_STATUSES).map((status) => ({
    label: FUNNEL_STATUSES_LABELS[status],
    value: status,
  }));

  const init = useMemo(() => {
    if (data) {
      return {
        full_name: data.full_name,
        description: data.description,
        phone_number: data.phone_number,
        status: data.status,
        remind_at: data.remind_at,
      };
    }
    return { status: FUNNEL_STATUSES.NEW_CLIENT, remind_at: null };
  }, [data]);

  const canEdit = useMemo(() => {
    if (!data) return true;
    if (data?.manager?.id === currentUser?.id) return true;
    return false;
  }, [currentUser, data]);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm handleSubmit={handleSubmit} init={init} schema={schema}>
          <Box sx={{ display: "flex", gap: "1rem" }}>
            <Stack spacing={2}>
              <InputForm
                name="full_name"
                inputProps={{ disabled: !canEdit }}
                fullWidth
                label="ФИО"
              />
              <Box sx={{ display: "flex", gap: "1rem" }}>
                <InputForm
                  name="phone_number"
                  inputProps={{ disabled: !canEdit }}
                  fullWidth
                  label="Номер"
                />
                <SelectForm
                  fullWidth
                  label="Статус"
                  name="status"
                  options={options}
                  placeholder="Выберите статус"
                  disabled={!canEdit}
                />
                {/* <SelectForm fullWidth label="Менеджер" name="manager" /> */}
              </Box>
              <TextAreaForm
                inputProps={{ disabled: !canEdit }}
                name="description"
                label="Краткое описание"
              />
              <CommentsSection
                disabled={!canEdit}
                label="Комментарии"
                id={data?.id}
              />
              <DateTimePickerForm
                disabled={!canEdit}
                name="remind_at"
                label="Напомнить"
              />
              {canEdit && (
                <Box
                  sx={{
                    display: "flex",
                    gap: "1rem",
                    justifyContent: "flex-end",
                  }}
                >
                  <GreyOutlineButton
                    onClick={() => setOpenModal(false)}
                    label="Отмена"
                  />
                  <PrimaryButton type="submit" label="Сохранить" />
                </Box>
              )}
            </Stack>
          </Box>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
