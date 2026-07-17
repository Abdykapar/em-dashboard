"use client";

import React, { useEffect, useState } from "react";
import { enqueueSnackbar } from "notistack";
import useHandleFiles from "@/hooks/useHandleFiles";
import handleApiError from "@/utils/handleApiError";
import { updateWebsiteAbout } from "@/services/website-about.service";
import { GalleryPhoto, GallerySelect, normalizeGalleryPhoto } from "./GalleryShared";

export default function AboutGalleryField({
  title,
  fieldName,
  initialPhotos,
  maxPhotos = 10
}: {
  title: string;
  fieldName: string;
  initialPhotos: unknown[];
  maxPhotos?: number;
}) {
  const { uploadFile, deleteFile } = useHandleFiles();
  const [pendingPhotos, setPendingPhotos] = useState<File[]>([]);
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const normalized = (initialPhotos || [])
      .map(normalizeGalleryPhoto)
      .filter((photo): photo is GalleryPhoto => photo !== null);
    setPhotos(normalized);
  }, [initialPhotos]);

  const savePhotos = async (nextPhotos: GalleryPhoto[]) => {
    await updateWebsiteAbout({ [fieldName]: nextPhotos.map((photo) => photo.id) });
  };

  const handlePhotosChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (pendingPhotos.length + photos.length + files.length > maxPhotos) {
      enqueueSnackbar(`Вы можете загрузить не более ${maxPhotos} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      event.target.value = "";
      return;
    }

    setPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    event.target.value = "";
  };

  const handlePendingPhotoDelete = (index: number) => {
    setPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGalleryPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = photos.filter((p) => p.id !== photo.id);
      await savePhotos(nextPhotos);
      setPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadPhotos = async () => {
    if (pendingPhotos.length === 0) return;

    setUploading(true);
    try {
      const uploaded = await Promise.all(pendingPhotos.map((file) => uploadFile(file)));
      const nextPhotos = [
        ...photos,
        ...uploaded.map((document) => ({ id: document.id, file: document.file }))
      ];
      await savePhotos(nextPhotos);
      setPhotos(nextPhotos);
      setPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <GallerySelect
      title={title}
      onPhotosChange={handlePhotosChange}
      onUploadPhotos={handleUploadPhotos}
      pendingPhotos={pendingPhotos}
      uploading={uploading}
      galleryPhotos={photos}
      onGalleryPhotoDelete={handleGalleryPhotoDelete}
      onPendingPhotoDelete={handlePendingPhotoDelete}
      maxPhotos={maxPhotos}
    />
  );
}
