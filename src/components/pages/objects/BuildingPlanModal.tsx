import PrimaryButton, {
  BlackButton,
} from "@/components/elements/buttons/Buttons";
import CheckboxForm from "@/components/elements/forms/CheckboxForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseRedIcon from "@/components/icons/CloseRedIcon";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import { useApartmentOptions } from "@/hooks/service/useApartmentOptions";
import { Box, IconButton, Stack } from "@mui/material";
import React, { ReactElement, useEffect, useMemo } from "react";
import * as yup from "yup";

function ImageBox({ children }: { children: ReactElement }) {
  return (
    <Box
      sx={{
        height: "96px",
        width: "96px",
        backgroundColor: "var(--mui-palette-background-default)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "4px",
        padding: "4px",
        position: "relative",
      }}
    >
      <IconButton
        sx={{ position: "absolute", top: "2px", right: "2px", padding: 0 }}
      >
        <CloseRedIcon />
      </IconButton>
      {children}
    </Box>
  );
}

function Item({ item }: { item: any }) {
  return (
    <Stack spacing={1} sx={{ marginLeft: "-10px" }}>
      <BaseText>{item?.floor} этаж</BaseText>
      <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <CheckboxForm label="А-1" name="floors.a1" />
        <CheckboxForm label="А-2" name="floors.a2" />
      </Box>
    </Stack>
  );
}

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле"),
  floors: yup.array(),
  room: yup.number(),
  block: yup.string(),
});

export default function BuildingPlanModal({
  openModal,
  setOpenModal,
  data: current,
  id,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
  id: string;
}) {
  const initData = {};
  const { data, fetch } = useApartmentOptions(false);

  useEffect(() => {
    fetch({ data_source: id });
  }, []);

  const options = useMemo(() => {
    return data?.reduce((acc: Record<string | number, any>, item) => {
      return Array.isArray(acc[item.floor])
        ? acc[item.floor].push(item)
        : (acc[item.floor] = [item]);
    }, {});
  }, [data]);

  console.log("options", options);

  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <FormikForm
        schema={schema}
        init={initData}
        handleSubmit={(...props) => {
          console.log("props", ...props);
          // handleSubmit(...props);
        }}
      >
        <Stack
          spacing={2}
          sx={{ width: "90vw", height: "90vh", padding: "24px" }}
        >
          <Box sx={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
            <Box sx={{ width: "400px" }}>
              <InputForm
                name="name"
                fullWidth
                label="Наименование"
                placeholder="Напишите..."
              />
            </Box>

            <Box sx={{ display: "flex", gap: "1rem" }}>
              <ImageBox>
                <PlusIcon />
              </ImageBox>

              <ImageBox>
                <img
                  src={
                    "https://img.freepik.com/free-photo/woman-beach-with-her-baby-enjoying-sunset_52683-144131.jpg?size=626&ext=jpg"
                  }
                  style={{ objectFit: "contain" }}
                  width={"100%"}
                />
              </ImageBox>
            </Box>
          </Box>

          <Stack spacing={2}>
            <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <FilterSearchIcon />
              <BaseText>Фильтр</BaseText>
            </Box>

            <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
              <SelectForm
                width="220px"
                label="Комнат"
                name="room"
                options={[]}
              />
              <SelectForm
                width="220px"
                label="Блок"
                name="block"
                options={[]}
              />
              <InputForm
                placeholder="42"
                fullWidth
                Icon={SearchIcon}
                name="search"
                handleChange={() => {}}
              />
            </Box>

            <Box
              sx={{
                padding: "16px",
                borderRadius: "8px",
                backgroundColor: "var(--mui-palette-background-default)",
                height: "calc(100vh - 480px)",
                overflow: "auto",
              }}
            >
              <Stack spacing={3}>
                <BigText>Выберите этажи</BigText>

                <Stack spacing={2}>
                  {/* {Object.entries(options)?.map((key, values) => (
                    <Item key={key} floor={key} rooms={values} />
                  ))} */}
                </Stack>
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ display: "flex", gap: "1rem" }}>
            <PrimaryButton type="submit" label="Сохранить" />
            <BlackButton onClick={() => setOpenModal(false)} label="Отмена" />
          </Box>
        </Stack>
      </FormikForm>
    </TransitionModal>
  );
}
