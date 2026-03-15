/* eslint-disable @typescript-eslint/no-explicit-any */
import ConfirmModal from "@/components/elements/ConfirmModal";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import useHandleFiles from "@/hooks/useHandleFiles";
import { Box, IconButton, Stack, styled } from "@mui/material";
import React, { useCallback } from "react";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function UserProfilePicture({
  url,
  setImage,
  imageId,
  removeProfilePicture
}: {
  url: string | null;
  setImage: (image: File | null) => void;
  imageId: string | null;
  removeProfilePicture: () => void;
}) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { deleteFile, deleting } = useHandleFiles();

  const handlePickImage = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setImage(file);
  };

  const handleDeleteImage = useCallback(() => {
    if (imageId) {
      setConfirmOpen(true);
    } else {
      setImage(null);
    }
  }, [imageId, setImage]);

  const onDelete = useCallback(async () => {
    if (imageId) {
      await deleteFile(imageId);
      setImage(null);
      removeProfilePicture();
    }
    setConfirmOpen(false);
  }, [deleteFile, imageId, removeProfilePicture, setImage]);

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "flex-end", gap: "0.4rem" }}>
        <Box
          sx={{
            width: "166px",
            height: "172px",
            background: url ? `url(${url})` : "#AEADAD",
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "8px"
          }}
        ></Box>
        <Stack>
          <IconButton onClick={handlePickImage}>
            <GalleryEdit />
          </IconButton>
          <VisuallyHiddenInput ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} />
          <IconButton onClick={handleDeleteImage}>
            <TrashIcon />
          </IconButton>
        </Stack>
      </Box>
      <ConfirmModal
        isDeleting={deleting}
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={onDelete}
        question="Вы уверены?"
        description="Вы действительно хотите удалить этот файл?"
      />
    </>
  );
}
