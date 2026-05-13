/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton, {
  RedButton,
} from "@/components/elements/buttons/Buttons";
import ConfirmModal from "@/components/elements/ConfirmModal";
import FormikForm from "@/components/elements/forms/FormikForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import TimePickerForm from "@/components/elements/forms/TimePickerForm";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { createTask, deleteTask, updateTask } from "@/services/tasks.service";
import { useAppSelector } from "@/store/hooks";
import { Box, IconButton, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo, useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  description: yup.string().required("Обязательное поле"),
  date: yup.string().required("Обязательное поле"),
  assignees: yup.string().required("Обязательное поле"),
});

export default function TaskCreateItem({
  openModal,
  setOpenModal,
  data,
  fetchTasks,
  tab,
  currentDay,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  fetchTasks: () => void;
  tab: any;
  currentDay?: any;
}) {
  const [loading, setLoading] = useState(false);
  const { data: users } = useUsersQuery(true, { pageSize: 1000 });
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const isEditable = useMemo(() => {
    if (!data) return true;
    if (data?.created_by.id === currentUser?.id) return true;
    return false;
  }, [data, currentUser]);

  const options = useMemo(() => {
    return users?.map((u: any) => ({
      label: [u.first_name, u.last_name].filter((i) => i).join(" "),
      value: u.id,
    }));
  }, [users]);

  const init = useMemo(
    () => ({
      description: data?.description ?? "",
      date: data?.date ?? new Date(currentDay.date),
      assignees: data?.assignees?.[0]?.id ?? "",
    }),
    [data, currentDay],
  );

  const handleSubmit = async (body: any) => {
    try {
      const content = {
        ...body,
        assignees: [body.assignees],
        board: tab.value,
        title: "no title",
      };
      setLoading(true);
      if (data?.id) {
        await updateTask(content, data?.id);
        enqueueSnackbar("Задача успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      } else {
        await createTask(content);
        enqueueSnackbar("Задача успешно создана", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" },
        });
      }
      setOpenModal(false);
      fetchTasks();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  function onDelete() {
    if (data?.id) {
      deleteTask(data?.id).then(() => {
        fetchTasks();
        setConfirmOpen(false);
      });
    }
  }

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
                justifyContent: "flex-end",
              }}
            >
              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <TextAreaForm
                inputProps={{ disabled: !isEditable }}
                fullWidth
                name="description"
                placeholder="Напишите что нибудь..."
              />
              <TimePickerForm
                name="date"
                format="HH:mm"
                disabled={!isEditable}
              />
              <SelectForm
                disabled={!isEditable}
                name="assignees"
                options={options}
              />
            </Stack>

            {isEditable ? (
              <Box
                sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}
              >
                <RedButton
                  label="Удалить"
                  sx={{ width: "150px" }}
                  onClick={() => setConfirmOpen(true)}
                />
                <PrimaryButton
                  loading={loading}
                  label="Сохранить"
                  sx={{ width: "150px" }}
                  type="submit"
                />
              </Box>
            ) : null}
          </Stack>
        </FormikForm>

        {confirmOpen && (
          <ConfirmModal
            open={confirmOpen}
            handleClose={() => setConfirmOpen(false)}
            handleConfirm={onDelete}
            question="Вы уверены?"
            description="Вы действительно хотите удалить?"
          />
        )}
      </CardLayout>
    </TransitionModal>
  );
}
