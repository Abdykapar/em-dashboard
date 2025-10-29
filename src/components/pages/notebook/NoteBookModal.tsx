/* eslint-disable @typescript-eslint/no-explicit-any */
import TransitionModal from "@/components/elements/TransitionModal";
import React from "react";
import NoteBookItem from "./NoteBookItem";

export default function NoteBookModal({
  openModal,
  setOpenModal,
  item,
}: {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  item?: any;
}) {
  return (
    <TransitionModal
      customStyle={{ minWidth: "unset" }}
      open={openModal}
      onClose={() => setOpenModal(false)}
    >
      <NoteBookItem view item={item} />
    </TransitionModal>
  );
}
