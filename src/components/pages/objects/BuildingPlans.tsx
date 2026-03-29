import {
  WhiteButton,
  WhiteIconButton,
} from "@/components/elements/buttons/Buttons";
import BaseText from "@/components/elements/Texts";
import Edit2Icon from "@/components/icons/Edit2Icon";
import PlusIcon from "@/components/icons/PlusIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useState } from "react";
import BuildingPlanModal from "./BuildingPlanModal";

export default function BuildingPlans({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Stack spacing={2}>
      <WhiteIconButton
        onClick={() => setOpen(true)}
        sx={{ width: "100%", height: "48px" }}
      >
        <PlusIcon />
      </WhiteIconButton>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <Box
          sx={{
            background: "var(--mui-palette-background-paper)",
            borderRadius: "8px",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            width: "100%",
          }}
        >
          {/* {a.photo && a.photo.file ? (
                                  <img alt="" width={56} height={56} src={a.photo?.file} />
                                ) : ( */}
          <Box
            sx={{
              width: "56px",
              height: "56px",
              backgroundColor: "var(--mui-palette-grey-300)",
              borderRadius: "4px",
            }}
          ></Box>
          {/* )} */}

          <Stack spacing={2}>
            <BaseText>кв2м:</BaseText>
            <BaseText>54 54.15 54.15</BaseText>
          </Stack>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              justifyContent: "flex-end",
            }}
          >
            <IconButton>
              <TrashIcon />
            </IconButton>
            <IconButton>
              <Edit2Icon />
            </IconButton>
          </Box>
        </Box>
        <Box
          sx={{
            background: "var(--mui-palette-background-paper)",
            borderRadius: "8px",
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            width: "100%",
          }}
        >
          {/* {a.photo && a.photo.file ? (
                                  <img alt="" width={56} height={56} src={a.photo?.file} />
                                ) : ( */}
          <Box
            sx={{
              width: "56px",
              height: "56px",
              backgroundColor: "var(--mui-palette-grey-300)",
              borderRadius: "4px",
            }}
          ></Box>
          {/* )} */}

          <Stack spacing={2}>
            <BaseText>кв2м:</BaseText>
            <BaseText>54 54.15 54.15</BaseText>
          </Stack>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              justifyContent: "flex-end",
            }}
          >
            <IconButton>
              <TrashIcon />
            </IconButton>
            <IconButton>
              <Edit2Icon />
            </IconButton>
          </Box>
        </Box>
      </Box>

      {open ? (
        <BuildingPlanModal
          openModal={open}
          setOpenModal={setOpen}
          data={null}
          id={id}
        />
      ) : null}
    </Stack>
  );
}
