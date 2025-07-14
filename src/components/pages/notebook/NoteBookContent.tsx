"use client";

import { SecondaryButton } from "@/components/elements/buttons/Buttons";
import AddIcon from "@/components/icons/AddIcon";
import { Box, Stack } from "@mui/material";
import React from "react";
import NoteBookItem from "./NoteBookItem";
import NoteBookFormModal from "./NoteNookFormModal";
import useModalHook from "@/hooks/useModalHook";
import NoteBookModal from "./NoteBookModal";

export default function NoteBookContent() {
  const { Modal: ShowNoteBook, setOpen } = useModalHook(NoteBookModal);
  const { Modal: AddNoteBook, setOpen: setOpenForm } =
    useModalHook(NoteBookFormModal);
  return (
    <>
      <Box
        sx={{
          backgroundImage: "url('/images/notebook-bg.png')",
          minHeight: "calc(100vh - 88px)",
          padding: "24px",
          backgroundColor: "#fff",
        }}
      >
        <Stack spacing={2}>
          <SecondaryButton
            label={<AddIcon />}
            sx={{ width: "100%", height: "56px !important" }}
            onClick={() => setOpenForm(true)}
          />

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <NoteBookItem handleClick={() => setOpen(true)} />
          </Box>
        </Stack>
      </Box>

      <ShowNoteBook />
      <AddNoteBook />
    </>
  );
}
