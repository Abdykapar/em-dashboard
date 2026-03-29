import PrimaryButton, {
  BlackButton,
} from "@/components/elements/buttons/Buttons";
import BaseCheckboxForm from "@/components/elements/forms/BaseCheckboxForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseSelectForm from "@/components/elements/forms/BaseSelectForm";
import SelectForm from "@/components/elements/forms/SelectForm";
import BaseText, { BigText } from "@/components/elements/Texts";
import TransitionModal from "@/components/elements/TransitionModal";
import CloseRedIcon from "@/components/icons/CloseRedIcon";
import FilterSearchIcon from "@/components/icons/FilterSearchIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import { Box, IconButton, Stack } from "@mui/material";
import React, { ReactElement } from "react";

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

function Item() {
  return (
    <Stack spacing={1} sx={{ marginLeft: "-10px" }}>
      <BaseText>1 этаж</BaseText>
      <Box sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <BaseCheckboxForm label="А-1" name="a1" />
        <BaseCheckboxForm label="А-2" name="a2" />
      </Box>
    </Stack>
  );
}

export default function BuildingPlanModal({
  openModal,
  setOpenModal,
  data,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  data: any;
}) {
  return (
    <TransitionModal open={openModal} onClose={() => setOpenModal(false)}>
      <Stack
        spacing={2}
        sx={{ width: "90vw", height: "90vh", padding: "24px" }}
      >
        <Box sx={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
          <Box sx={{ width: "400px" }}>
            <BaseInputForm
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
            <BaseSelectForm
              width="220px"
              label="Комнат"
              name="room"
              options={[]}
            />
            <BaseSelectForm
              width="220px"
              label="Блок"
              name="block"
              options={[]}
            />
            <BaseInputForm
              placeholder="42"
              fullWidth
              Icon={SearchIcon}
              value={""}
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
                <Item />
              </Stack>
            </Stack>
          </Box>
        </Stack>

        <Box sx={{ display: "flex", gap: "1rem" }}>
          <PrimaryButton label="Сохранить" />
          <BlackButton onClick={() => setOpenModal(false)} label="Отмена" />
        </Box>
      </Stack>
    </TransitionModal>
  );
}
