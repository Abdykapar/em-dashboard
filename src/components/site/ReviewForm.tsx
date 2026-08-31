/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import InputForm from "@/components/elements/forms/InputForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteReviews,
  updateWebsiteReviews,
  deleteWebsiteReviews
} from "@/services/website-reviews.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";
import { enqueueSnackbar } from "notistack";

export const emptyReviewValues = {
  name: "",
  text: ""
};

export function getImageSrc(image: any): string | null {
  if (!image) return null;
  return typeof image === "string" ? image : image?.file || null;
}

function ReviewFormFields({
  imageUrl,
  onPickImage,
  onRemoveImage,
  fileInputRef,
  onImageFileChange
}: {
  imageUrl: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <Stack spacing={2}>
      <Stack spacing={1} alignItems="center">
        <Box
          onClick={onPickImage}
          sx={{
            width: "96px",
            height: "96px",
            borderRadius: "50%",
            background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
            backgroundSize: "cover",
            backgroundPosition: "center",
            cursor: "pointer"
          }}
        >
          <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={onImageFileChange} />
        </Box>

        <Box sx={{ display: "flex", gap: "0.5rem" }}>
          <IconButton
            size="small"
            onClick={onPickImage}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <GalleryEdit width={18} height={18} />
          </IconButton>
          <IconButton
            size="small"
            onClick={onRemoveImage}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <TrashIcon width={18} height={18} />
          </IconButton>
        </Box>
      </Stack>

      <InputForm label="Имя" fullWidth placeholder="Напишите" name="name" />
      <TextAreaForm label="Текст" fullWidth placeholder="Напишите" name="text" />
    </Stack>
  );
}

function buildPayload(values: Record<string, any>, language: string, review?: Record<string, any>) {
  return {
    name: values.name,
    text: { ...review?.text, [language]: values.text }
  } as Record<string, unknown>;
}

export function ReviewCreateForm({ onCreated }: { onCreated: () => void }) {
  const { language } = useSiteAdminContext();
  const { uploadFile } = useHandleFiles();
  const [image, setImage] = useState<File | null>(null);
  const [creating, setCreating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageUrl = image ? URL.createObjectURL(image) : null;

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  const handleCreate = async (values: Record<string, any>, { resetForm }: any) => {
    try {
      setCreating(true);
      const data = buildPayload(values, language.value);
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.avatar = uploadedDocument.id;
      }
      await createWebsiteReviews(data);
      enqueueSnackbar("Отзыв успешно создан.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      resetForm();
      setImage(null);
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <FormikForm init={emptyReviewValues} handleSubmit={handleCreate}>
      <Stack spacing={2}>
        <ReviewFormFields
          imageUrl={imageUrl}
          onPickImage={() => fileInputRef.current?.click()}
          onRemoveImage={() => setImage(null)}
          fileInputRef={fileInputRef}
          onImageFileChange={handleImageFileChange}
        />
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <GreenButton type="submit" label="Создать" loading={creating} disabled={creating} />
        </Box>
      </Stack>
    </FormikForm>
  );
}

export function ReviewEditForm({
  review,
  onUpdated,
  onDeleted
}: {
  review: any;
  onUpdated: () => void;
  onDeleted: () => void;
}) {
  const { language } = useSiteAdminContext();
  const { uploadFile } = useHandleFiles();
  const [image, setImage] = useState<File | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const existingImage = getImageSrc(review.avatar);
  const imageUrl = image ? URL.createObjectURL(image) : imageRemoved ? null : existingImage;

  const initialValues = useMemo(
    () => ({
      name: review.name || "",
      text: review.text?.[language.value] || ""
    }),
    [review, language.value]
  );

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImageRemoved(false);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setImageRemoved(true);
  };

  const handleUpdate = async (values: Record<string, any>) => {
    try {
      setUpdating(true);
      const data = buildPayload(values, language.value, review);
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.avatar = uploadedDocument.id;
      } else if (imageRemoved) {
        data.avatar = "";
      }
      await updateWebsiteReviews(data, review.id);
      setImage(null);
      setImageRemoved(false);
      enqueueSnackbar("Отзыв успешно обновлён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteReviews(review.id);
      enqueueSnackbar("Отзыв успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <Box>
      <FormikForm key={`${review.id}-${language.value}`} init={initialValues} handleSubmit={handleUpdate}>
        <Stack spacing={2}>
          <ReviewFormFields
            imageUrl={imageUrl}
            onPickImage={() => fileInputRef.current?.click()}
            onRemoveImage={handleRemoveImage}
            fileInputRef={fileInputRef}
            onImageFileChange={handleImageFileChange}
          />
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <RedButton
              label="Удалить"
              onClick={() => setConfirmOpen(true)}
              loading={deleting}
              disabled={deleting || updating}
            />
            <GreenButton
              type="submit"
              label="Сохранить"
              loading={updating}
              disabled={updating || deleting}
            />
          </Box>
        </Stack>
      </FormikForm>

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={handleDelete}
        isDeleting={deleting}
        question="Вы уверены?"
        description="Вы действительно хотите удалить этот отзыв?"
      />
    </Box>
  );
}
