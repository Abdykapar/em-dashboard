/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useState } from "react";
import { Box, Stack } from "@mui/material";
import InputForm from "@/components/elements/forms/InputForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteVacancies,
  updateWebsiteVacancies,
  deleteWebsiteVacancies
} from "@/services/website-vacancies.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import { enqueueSnackbar } from "notistack";

export const emptyVacancyValues = {
  position: "",
  requirements: ""
};

function VacancyFormFields() {
  return (
    <>
      <InputForm label="Должность" fullWidth placeholder="Напишите" name="position" />
      <TextAreaForm label="Требования" fullWidth placeholder="Напишите" name="requirements" />
    </>
  );
}

function buildPayload(values: Record<string, any>, language: string, vacancy?: Record<string, any>) {
  return {
    position: { ...vacancy?.position, [language]: values.position },
    requirements: { ...vacancy?.requirements, [language]: values.requirements }
  } as Record<string, unknown>;
}

export function VacancyCreateForm({ onCreated }: { onCreated: () => void }) {
  const { language } = useSiteAdminContext();
  const [creating, setCreating] = useState(false);

  const handleCreate = async (values: Record<string, any>, { resetForm }: any) => {
    try {
      setCreating(true);
      const data = buildPayload(values, language.value);
      await createWebsiteVacancies(data);
      enqueueSnackbar("Вакансия успешно создана.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      resetForm();
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании вакансии.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <FormikForm init={emptyVacancyValues} handleSubmit={handleCreate}>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <GreenButton type="submit" label="Создать" loading={creating} disabled={creating} />
        </Box>
        <VacancyFormFields />
      </Stack>
    </FormikForm>
  );
}

export function VacancyEditForm({
  vacancy,
  onUpdated,
  onDeleted
}: {
  vacancy: any;
  onUpdated: () => void;
  onDeleted: () => void;
}) {
  const { language } = useSiteAdminContext();
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const initialValues = useMemo(
    () => ({
      position: vacancy.position?.[language.value] || "",
      requirements: vacancy.requirements?.[language.value] || ""
    }),
    [vacancy, language.value]
  );

  const handleUpdate = async (values: Record<string, any>) => {
    try {
      setUpdating(true);
      const data = buildPayload(values, language.value, vacancy);
      await updateWebsiteVacancies(data, vacancy.id);
      enqueueSnackbar("Вакансия успешно обновлена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении вакансии.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteVacancies(vacancy.id);
      enqueueSnackbar("Вакансия успешно удалена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении вакансии.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <Box>
      <FormikForm key={`${vacancy.id}-${language.value}`} init={initialValues} handleSubmit={handleUpdate}>
        <Stack spacing={2}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <RedButton
              label="Удалить"
              onClick={() => setConfirmOpen(true)}
              loading={deleting}
              disabled={deleting || updating}
            />
            <GreenButton
              type="submit"
              label="Сохранить"
              loading={updating}
              disabled={updating || deleting}
            />
          </Box>
          <VacancyFormFields />
        </Stack>
      </FormikForm>

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={handleDelete}
        isDeleting={deleting}
        question="Вы уверены?"
        description="Вы действительно хотите удалить эту вакансию?"
      />
    </Box>
  );
}
