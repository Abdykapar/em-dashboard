/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, FormControlLabel, IconButton, Stack, Switch } from "@mui/material";
import { useFormikContext } from "formik";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteNews,
  updateWebsiteNews,
  deleteWebsiteNews,
  websiteNewsList,
} from "@/services/website-news.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";
import { enqueueSnackbar } from "notistack";

const emptyNewsValues = {
  title: "",
  description: "",
  useful: false
};

function getImageSrc(image: any): string | null {
  if (!image) return null;
  return typeof image === "string" ? image : image?.file || null;
}

function UsefulSwitch({ name }: { name: string }) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const checked = Boolean(values[name]);

  return (
    <FormControlLabel
      control={<Switch checked={checked} onChange={(e) => setFieldValue(name, e.target.checked)} />}
      label="ПОЛЕЗНОЕ"
    />
  );
}

function NewsFormFields({
  imageUrl,
  onPickImage,
  onRemoveImage,
  fileInputRef,
  onImageFileChange,
}: {
  imageUrl: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const { values } = useFormikContext<Record<string, any>>();
  const isUseful = Boolean(values.useful);

  return (
    <Stack spacing={2}>
      <UsefulSwitch name="useful" />
      <Box sx={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        {!isUseful && (
          <Stack spacing={1} sx={{ width: "240px" }}>
            <Box
              onClick={onPickImage}
              sx={{
                width: "100%",
                height: "180px",
                borderRadius: "8px",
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
        )}

        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <InputForm label="Название" fullWidth placeholder="Напишите" name="title" />
          <Box sx={{ flex: 1, minWidth: "220px" }}>
            <TextAreaForm label="Описание" fullWidth name="description" />
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}

function buildPayload(values: Record<string, any>, language: string, news?: Record<string, any>) {
  return {
    title: { ...news?.title, [language]: values.title },
    description: { ...news?.description, [language]: values.description },
    source: values.useful ? "useful" : ""
  } as Record<string, unknown>;
}

function CreateNewsCard({ onCreated }: { onCreated: () => void }) {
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
      if (!values.useful && image) {
        const uploadedDocument = await uploadFile(image);
        data.cover = uploadedDocument.id;
      }
      await createWebsiteNews(data);
      enqueueSnackbar("Новость успешно создана.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      resetForm();
      setImage(null);
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании новости.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <Box
      sx={{
        padding: "1rem",
        borderRadius: "8px",
        backgroundColor: "var(--mui-palette-background-paper)",
      }}
    >
      <FormikForm init={emptyNewsValues} handleSubmit={handleCreate}>
        <Stack spacing={2}>
          <NewsFormFields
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
    </Box>
  );
}

function NewsCard({
  news,
  onUpdated,
  onDeleted,
}: {
  news: any;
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

  const existingImage = getImageSrc(news.cover);
  const imageUrl = image ? URL.createObjectURL(image) : imageRemoved ? null : existingImage;

  const initialValues = useMemo(
    () => ({
      title: news.title?.[language.value] || "",
      description: news.description?.[language.value] || "",
      useful: news.source === "useful"
    }),
    [news, language.value]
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
      const data = buildPayload(values, language.value, news);
      if (values.useful) {
        data.cover = "";
      } else if (image) {
        const uploadedDocument = await uploadFile(image);
        data.cover = uploadedDocument.id;
      } else if (imageRemoved) {
        data.cover = "";
      }
      await updateWebsiteNews(data, news.id);
      setImage(null);
      setImageRemoved(false);
      enqueueSnackbar("Новость успешно обновлена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении новости.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteNews(news.id);
      enqueueSnackbar("Новость успешно удалена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении новости.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ padding: "1rem", borderRadius: "8px" }}>
      <FormikForm
        key={`${news.id}-${language.value}`}
        init={initialValues}
        handleSubmit={handleUpdate}
      >
        <Stack spacing={2}>
          <NewsFormFields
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
        description="Вы действительно хотите удалить эту новость?"
      />
    </Box>
  );
}

export default function NewsBlock() {
  const [newsData, setNewsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchNews = async () => {
    try {
      const response = await websiteNewsList();
      setNewsData(response.results || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Новостной блок" base />

        <CreateNewsCard onCreated={fetchNews} />

        <Stack spacing={2}>
          {isLoaded &&
            newsData.map((news) => (
              <NewsCard
                key={news.id}
                news={news}
                onUpdated={fetchNews}
                onDeleted={fetchNews}
              />
            ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
