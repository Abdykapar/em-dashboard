import TransitionModal from "@/components/elements/TransitionModal";
import React from "react";
import NoteBookItem from "./NoteBookItem";

export default function NoteBookModal({
  openModal,
  setOpenModal,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
}) {
  return (
    <TransitionModal
      customStyle={{ minWidth: "unset" }}
      open={openModal}
      onClose={() => setOpenModal(false)}
    >
      <NoteBookItem view />
    </TransitionModal>
  );
}
