"use client";

import { SecondaryButton } from "@/components/elements/buttons/Buttons";
import AddIcon from "@/components/icons/AddIcon";
import { Box, Stack } from "@mui/material";
import React, { useEffect } from "react";
import NoteBookItem from "./NoteBookItem";
import NoteBookFormModal from "./NoteNookFormModal";
import useModalHook from "@/hooks/useModalHook";
import NoteBookModal from "./NoteBookModal";
import { getList, NotepadInterface } from "@/services/notepad.service";

export default function NoteBookContent() {
  const { Modal: ShowNoteBook, setOpen } = useModalHook(NoteBookModal);
  const { Modal: AddNoteBook, setOpen: setOpenForm } =
    useModalHook(NoteBookFormModal);

  const [data, setData] = React.useState<NotepadInterface[]>([]);
  const [selectedItem, setSelectedItem] =
    React.useState<NotepadInterface | null>();

  async function fetchData() {
    const { results = [] } = await getList();
    setData(results);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Box
        sx={{
          backgroundImage: "url('/images/notebook-bg.png')",
          minHeight: "calc(100vh - 88px)",
          padding: "24px",
          backgroundColor: "var(--mui-palette-background-paper);ll",
        }}
      >
        <Stack spacing={2}>
          <SecondaryButton
            label={<AddIcon />}
            sx={{ width: "100%", height: "56px !important" }}
            onClick={() => setOpenForm(true)}
          />

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {data.map((item, index) => (
              <NoteBookItem
                key={index}
                handleClick={() => {
                  setSelectedItem(item);
                  setOpen(true);
                }}
                item={item}
                refetch={fetchData}
              />
            ))}
          </Box>
        </Stack>
      </Box>

      <ShowNoteBook item={selectedItem} />
      <AddNoteBook refetch={fetchData} />
    </>
  );
}
