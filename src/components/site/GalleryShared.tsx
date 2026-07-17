"use client";

import React from "react";
import { Box, IconButton, Stack, styled } from "@mui/material";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseText from "@/components/elements/Texts";
import CloseSquare from "@/components/icons/CloseSquare";
import { BlackButton } from "@/components/elements/buttons/Buttons";

export interface GalleryPhoto {
  id: string;
  file: string;
}

export function normalizeGalleryPhoto(item: unknown): GalleryPhoto | null {
  if (!item) return null;
  if (typeof item === "string") return { id: item, file: item };
  const photo = item as { id?: string; file?: string };
  if (!photo.id) return null;
  return { id: photo.id, file: photo.file || photo.id };
}

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1
});

export function PhotoPreview({ src, onDelete }: { src: string; onDelete: () => void }) {
  return (
    <Box sx={{ position: "relative" }}>
      <IconButton sx={{ position: "absolute", top: "-10px", right: "-10px" }} onClick={onDelete}>
        <CloseSquare color="var(--mui-palette-grey-300)" />
      </IconButton>
      <Box
        component="img"
        src={src}
        sx={{
          width: "100%",
          height: "164px",
          objectFit: "cover",
          borderRadius: "0.5rem"
        }}
      />
    </Box>
  );
}

const DEFAULT_MAX_PHOTOS = 5;

export function GallerySelect({
  title,
  onPhotosChange,
  onUploadPhotos,
  pendingPhotos,
  uploading,
  galleryPhotos,
  onGalleryPhotoDelete,
  onPendingPhotoDelete,
  maxPhotos = DEFAULT_MAX_PHOTOS
}: {
  title: string;
  onPhotosChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUploadPhotos?: () => void;
  pendingPhotos: File[];
  uploading?: boolean;
  galleryPhotos: GalleryPhoto[];
  onGalleryPhotoDelete?: (photo: GalleryPhoto) => void;
  onPendingPhotoDelete: (index: number) => void;
  maxPhotos?: number;
}) {
  const totalPhotos = pendingPhotos.length + galleryPhotos.length;
  return (
    <Stack spacing={2}>
      <ContainerTitle title={title} base />
      <Stack direction="row" spacing={2} alignItems="center">
        <BlackButton
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          disabled={totalPhotos >= maxPhotos}
        >
          <BaseText>Выбрать фото</BaseText>
          <VisuallyHiddenInput type="file" onChange={onPhotosChange} multiple accept="image/*" />
        </BlackButton>
        {onUploadPhotos && pendingPhotos.length > 0 && (
          <BlackButton variant="contained" onClick={onUploadPhotos} disabled={uploading}>
            <BaseText>{uploading ? "Загрузка..." : "Загрузить"}</BaseText>
          </BlackButton>
        )}
        <BaseText>
          {totalPhotos}/{maxPhotos}
        </BaseText>
      </Stack>
      {totalPhotos > 0 && (
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {galleryPhotos?.map((photo) => (
            <PhotoPreview key={photo.id} src={photo.file} onDelete={() => onGalleryPhotoDelete?.(photo)} />
          ))}
          {pendingPhotos?.map((file, index) => (
            <PhotoPreview
              key={index}
              src={URL.createObjectURL(file)}
              onDelete={() => onPendingPhotoDelete(index)}
            />
          ))}
        </Box>
      )}
    </Stack>
  );
}
