import BackButton from "@/components/elements/buttons/BackButton";
import PrimaryButton, { WhiteButton } from "@/components/elements/buttons/Buttons";
import { BaseTitle } from "@/components/elements/Texts";
import Edit2Icon from "@/components/icons/Edit2Icon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import ObjectList from "./ObjectsList";

export default function SingleBuilding() {
  return (
    <Stack>
      <Box
        sx={{ display: "flex", alignItems: "flex-start", columnGap: "1rem", justifyContent: "space-between" }}
      >
        <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
          <BackButton />
          <Box
            sx={{
              width: "208px",
              height: "208px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              background: "#D9D9D9"
            }}
          >
            <img src={"/images/pic.png"} alt="" />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-start",
              height: "208px"
            }}
          >
            <BaseTitle sxStyle={{ fontSize: "18px", mt: "0.5rem" }}>Bereke</BaseTitle>

            <Stack spacing={1}>
              <IconButton>
                <TrashIcon />
              </IconButton>
              <IconButton>
                <Edit2Icon />
              </IconButton>
            </Stack>
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: "1rem" }}>
          <PrimaryButton label="1c квартиры" />
          <WhiteButton label="Планировки (фото)" />
        </Box>
      </Box>

      <ObjectList data={[]} />
    </Stack>
  );
}
