import PrimaryButton, {
  GreyOutlineButton,
  TextButton,
} from "@/components/elements/buttons/Buttons";
import CommentsSection from "@/components/elements/CommentsSection";
import DateTimePickerForm from "@/components/elements/forms/DateTimePicker";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import TransitionModal from "@/components/elements/TransitionModal";
import UserCircleAddIcon from "@/components/icons/UserCircleAddIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box, Stack } from "@mui/material";
import React from "react";

export default function FunnelFormModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenModal(false);
  };
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm handleSubmit={handleSubmit} init={{}} schema={{}}>
          <Box sx={{ display: "flex", gap: "1rem" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "column",
              }}
            >
              <Stack spacing={2}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "148px",
                    height: "150px",
                    backgroundColor: "secondary.main",
                  }}
                >
                  <UserCircleAddIcon />
                </Box>

                <SelectForm label="Статус" name="status" />
              </Stack>

              <Stack spacing={1}>
                <PrimaryButton label="Сохранить" />
                <GreyOutlineButton label="Отмена" />
                <TextButton
                  sx={{ color: "var(--mui-palette-red-main) !important" }}
                  label="Удалить"
                />
              </Stack>
            </Box>

            <Stack spacing={2}>
              <InputForm fullWidth label="ФИО" />
              <Box sx={{ display: "flex", gap: "1rem" }}>
                <InputForm fullWidth label="Номер" />
                <SelectForm fullWidth label="Менеджер" name="manager" />
              </Box>
              <TextAreaForm label="Краткое описание" />
              <CommentsSection label="Комментарии" />
              <DateTimePickerForm label="Напомнить" />
            </Stack>
          </Box>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
