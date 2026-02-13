/* eslint-disable @typescript-eslint/no-explicit-any */
import TransitionModal from "@/components/elements/TransitionModal";
import React from "react";
import Employee from "./Employee";

export default function EmployeeEditModal({
  openModal,
  setOpenModal,
  data,
}: {
  openModal: boolean;
  setOpenModal: () => void;
  data: any;
}) {
  return (
    <TransitionModal open={openModal} onClose={setOpenModal}>
      <Employee data={data} onClose={setOpenModal} />
    </TransitionModal>
  );
}
