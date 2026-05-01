/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import DateTimePickerForm from "@/components/elements/forms/DateTimePicker";
import FormikForm from "@/components/elements/forms/FormikForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import CardLayout from "@/components/layouts/CardLayout";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { createTask, updateTask } from "@/services/tasks.service";
import { Box, IconButton, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import React, { useMemo, useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  description: yup.string().required("Обязательное поле"),
  date: yup.string().required("Обязательное поле"),
  assignees: yup.string()
});

export default function TaskCreateItem({
  openModal,
  setOpenModal,
  data,
  fetchTasks,
  tab
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  fetchTasks: () => void;
  tab: any;
}) {
  const [loading, setLoading] = useState(false);
  const { data: users } = useUsersQuery(true, { pageSize: 1000 });

  const options = useMemo(() => {
    return users?.map((u: any) => ({
      label: [u.first_name, u.last_name].filter((i) => i).join(" "),
      value: u.id
    }));
  }, [users]);

  const init = useMemo(
    () => ({
      description: data?.description ?? "",
      date: data?.date ?? "",
      assignees: data?.assignees?.[0] ?? ""
    }),
    [data]
  );

  const handleSubmit = async (body: any) => {
    try {
      const content = {
        ...body,
        assignees: [body.assignees],
        board: tab.value,
        date: "",
        time: "",
        title: ""
      };
      setLoading(true);
      if (data?.id) {
        await updateTask(content, data?.id);
        enqueueSnackbar("Задача успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      } else {
        await createTask(content);
        enqueueSnackbar("Задача успешно создана", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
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
                justifyContent: "flex-end"
              }}
            >
              <IconButton onClick={() => setOpenModal(false)}>
                <CloseSquare />
              </IconButton>
            </Box>

            <Stack spacing={2}>
              <TextAreaForm fullWidth name="description" placeholder="Напишите что нибудь..." />
              <DateTimePickerForm name="date" />
              <SelectForm name="assignees" options={options} />
            </Stack>

            <Box sx={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <PrimaryButton loading={loading} label="Сохранить" sx={{ width: "150px" }} type="submit" />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>
    </TransitionModal>
  );
}
