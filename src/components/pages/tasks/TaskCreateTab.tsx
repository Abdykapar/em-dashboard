/* eslint-disable @typescript-eslint/no-explicit-any */
import PrimaryButton from "@/components/elements/buttons/Buttons";
import BaseCheckboxForm from "@/components/elements/forms/BaseCheckboxForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import { BaseTitle } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseSquare from "@/components/icons/CloseSquare";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { useUsersQuery } from "@/hooks/service/useUsersQuery";
import { createBoard, updateBoard } from "@/services/tasks.service";
import { Box, IconButton, Stack } from "@mui/material";
import debounce from "lodash.debounce";
import { enqueueSnackbar } from "notistack";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле"),
  members: yup.array()
});

function SelectMembers({ members, setMembers }: any) {
  const { data, fetch } = useUsersQuery(true, { pageSize: 1000 });
  const fetchRef = useRef(fetch);

  useEffect(() => {
    fetchRef.current = fetch;
  }, [fetch]);

  const debouncedRef = useRef(
    debounce((search: string) => {
      fetchRef.current?.({ search, page: 0 });
    }, 500)
  );

  useEffect(() => {
    return () => {
      debouncedRef.current.cancel();
    };
  }, []);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedRef.current(e.target.value);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setMembers([...members, e.target.value]);
    } else setMembers(members.filter((i: string) => i !== e.target.value));
  };
  return (
    <Stack spacing={2}>
      <BaseInputForm fullWidth placeholder="Имя Сотрудника" Icon={SearchIcon} handleChange={handleSearch} />

      <Stack spacing={1}>
        {data?.map((user: any) => (
          <BaseCheckboxForm
            key={user.id}
            onChange={onChange}
            checked={members?.includes(user.id)}
            name="member"
            value={user.id}
            label={[user.first_name, user.last_name].filter((i) => i).join(" ")}
          />
        ))}
      </Stack>
    </Stack>
  );
}

export default function TaskCreateTab({
  openModal,
  setOpenModal,
  data,
  fetchBoards
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  fetchBoards: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState([]);

  const init = useMemo(
    () => ({
      name: data?.name,
      members: []
    }),
    [data]
  );

  useEffect(() => {
    if (data?.members && data?.members.length) {
      setMembers(data.members.map((m: any) => m.id));
    }
  }, [data]);

  const handleSubmit = async (body: any) => {
    try {
      const content = {
        ...body,
        members
      };
      setLoading(true);
      if (data?.id) {
        await updateBoard(content, data?.id);
        enqueueSnackbar("Доска успешно обновлена", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      } else {
        await createBoard(content);
        enqueueSnackbar("Доска успешно создана", {
          variant: "success",
          anchorOrigin: { vertical: "top", horizontal: "right" }
        });
      }
      setOpenModal(false);
      fetchBoards();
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
              <SelectMembers members={members} setMembers={setMembers} />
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
