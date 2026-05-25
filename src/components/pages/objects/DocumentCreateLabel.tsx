/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { createPaperCategory, updatePaperCategory } from "@/services/papers.service";
import { Box, IconButton, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo, useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле")
});

export default function DocumentCreateLabel({
  openModal,
  setOpenModal,
  data,
  fetchLabels
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  fetchLabels: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const init = useMemo(
    () => ({
      name: data?.name
    }),
    [data]
  );

  const handleSubmit = async (body: any) => {
    try {
      const content = {
        ...body
      };
      setLoading(true);
      if (data?.id) {
        await updatePaperCategory(data?.id, content);
        enqueueSnackbar("Доска успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      } else {
        await createPaperCategory(content);
        enqueueSnackbar("Доска успешно создана", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      }
      setOpenModal(false);
      fetchLabels();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <CardLayout>
        <FormikForm schema={schema} init={init} handleSubmit={handleSubmit}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                justifyContent: "space-between"
              }}
            >
              <BaseTitle>{data?.id ? "Обновить доску" : "Создать доску"}</BaseTitle>

              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <InputForm fullWidth name="name" label="Название" />
            </Stack>

            <Box sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <PrimaryButton loading={loading} label="Создать" sx={{ width: "150px" }} type="submit" />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
