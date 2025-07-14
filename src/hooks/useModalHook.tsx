import React, { useState } from "react";

export default function useModalHook(Modal: React.ElementType) {
  const [open, setOpen] = useState(false);

  function ModalWrapper() {
    return <Modal openModal={open} setOpenModal={setOpen} />;
  }

  return {
    Modal: ModalWrapper,
    open,
    setOpen,
  };
}
