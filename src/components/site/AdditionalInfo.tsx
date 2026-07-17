/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import ArrowLeft2Icon from "@/components/icons/ArrowLeft2Icon";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import GalleryEdit from "@/components/icons/GalleryEdit";
import DocumentIcon from "@/components/icons/DocumentIcon";
import BaseText from "@/components/elements/Texts";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import { updateWebsiteBuilding } from "@/services/website-building.service";
import { downloadDocument } from "@/services/document.service";
import { enqueueSnackbar } from "notistack";
import useHandleFiles from "@/hooks/useHandleFiles";
import handleApiError from "@/utils/handleApiError";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";

export interface NearbyItem {
  title: Record<string, string>;
  photo: string;
  photoUrl: string;
}

function normalizeCardItem(item: unknown): NearbyItem | null {
  if (!item || typeof item !== "object") return null;
  const raw = item as { title?: Record<string, string>; photo?: unknown };
  const photo = raw.photo;

  let photoId = "";
  let photoUrl = "";
  if (typeof photo === "string") {
    photoId = photo;
    photoUrl = photo;
  } else if (photo && typeof photo === "object") {
    const doc = photo as { id?: string; file?: string };
    photoId = doc.id || "";
    photoUrl = doc.file || doc.id || "";
  }

  if (!photoId) return null;
  return { title: raw.title || {}, photo: photoId, photoUrl };
}

function toPayloadItem(item: NearbyItem) {
  return { title: item.title, photo: item.photo };
}

const cardSx = {
  width: "280px",
  flexShrink: 0,
  padding: "1rem",
  borderRadius: "8px",
  backgroundColor: "var(--mui-palette-background-paper)",
  border: "1px solid transparent",
  "&:focus-within": {
    borderColor: "var(--mui-palette-info-main)"
  }
};

function DownloadIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 3V16M12 16L16 11.625M12 16L8 11.625"
        stroke="#2664EB"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 15V16C21 18.7614 18.7614 21 16 21H8C5.23858 21 3 18.7614 3 16V15"
        stroke="#2664EB"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ItemImage({
  imageUrl,
  onPickImage,
  onImageFileChange,
  fileInputRef
}: {
  imageUrl: string | null;
  onPickImage: () => void;
  onImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <Stack spacing={1}>
      <Box
        onClick={onPickImage}
        sx={{
          position: "relative",
          width: "100%",
          height: "140px",
          borderRadius: "8px",
          background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
          backgroundSize: "cover",
          backgroundPosition: "center",
          cursor: "pointer"
        }}
      >
        <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={onImageFileChange} />
      </Box>
      <IconButton
        size="small"
        onClick={onPickImage}
        sx={{ backgroundColor: "var(--mui-palette-background-paper)", alignSelf: "flex-start" }}
      >
        <GalleryEdit width={18} height={18} />
      </IconButton>
    </Stack>
  );
}

function DocumentPicker({
  fileName,
  onPickFile,
  onFileChange,
  fileInputRef,
  onDownload
}: {
  fileName: string;
  onPickFile: () => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onDownload?: () => void;
}) {
  return (
    <Stack spacing={1}>
      <Box
        onClick={onPickFile}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem",
          borderRadius: "8px",
          backgroundColor: "var(--mui-palette-secondary-main)",
          cursor: "pointer"
        }}
      >
        <DocumentIcon />
        <BaseText
          sxStyle={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
        >
          {fileName || "Файл не выбран"}
        </BaseText>
        <input ref={fileInputRef} type="file" hidden onChange={onFileChange} />
      </Box>
      <Box sx={{ display: "flex", gap: "0.5rem" }}>
        <IconButton
          size="small"
          onClick={onPickFile}
          sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
        >
          <GalleryEdit width={18} height={18} />
        </IconButton>
        {onDownload && (
          <IconButton
            size="small"
            onClick={onDownload}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <DownloadIcon />
          </IconButton>
        )}
      </Box>
    </Stack>
  );
}

function CreateNearbyCard({
  buildingId,
  fieldName,
  existingItems,
  variant = "image",
  language,
  onCreated
}: {
  buildingId: string;
  fieldName: string;
  existingItems: NearbyItem[];
  variant?: "image" | "document";
  language: string;
  onCreated: (item: NearbyItem) => void;
}) {
  const { uploadFile } = useHandleFiles();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageUrl = file ? URL.createObjectURL(file) : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleCreate = async () => {
    if (!file) {
      enqueueSnackbar(variant === "document" ? "Выберите файл" : "Выберите изображение", {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      return;
    }

    try {
      setCreating(true);
      const document = await uploadFile(file);
      const newItem: NearbyItem = {
        title: { [language]: title },
        photo: document.id,
        photoUrl: document.file
      };
      const nextItems = [...existingItems, newItem];
      await updateWebsiteBuilding({ [fieldName]: nextItems.map(toPayloadItem) }, buildingId);
      onCreated(newItem);
      setFile(null);
      setTitle("");
      enqueueSnackbar("Объект добавлен.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setCreating(false);
    }
  };

  return (
    <Stack spacing={2} sx={cardSx}>
      {variant === "document" ? (
        <DocumentPicker
          fileName={title}
          onPickFile={() => fileInputRef.current?.click()}
          onFileChange={handleFileChange}
          fileInputRef={fileInputRef}
        />
      ) : (
        <ItemImage
          imageUrl={imageUrl}
          onPickImage={() => fileInputRef.current?.click()}
          onImageFileChange={handleFileChange}
          fileInputRef={fileInputRef}
        />
      )}
      <BaseInputForm
        label="Название"
        fullWidth
        placeholder="Напишите"
        value={title}
        handleChange={(e) => setTitle(e.target.value)}
      />
      <GreenButton label="Создать" onClick={handleCreate} loading={creating} disabled={creating} />
    </Stack>
  );
}

function NearbyCard({
  item,
  index,
  buildingId,
  fieldName,
  existingItems,
  variant = "image",
  language,
  onUpdated,
  onDeleted
}: {
  item: NearbyItem;
  index: number;
  buildingId: string;
  fieldName: string;
  existingItems: NearbyItem[];
  variant?: "image" | "document";
  language: string;
  onUpdated: (index: number, item: NearbyItem) => void;
  onDeleted: (index: number) => void;
}) {
  const { uploadFile, deleteFile } = useHandleFiles();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState(item.title?.[language] || "");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageUrl = file ? URL.createObjectURL(file) : item.photoUrl;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleDownload = async () => {
    try {
      const response = await downloadDocument(item.photo);
      if (!response.ok) throw new Error(`Failed to download: ${response.status}`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = window.document.createElement("a");
      link.href = url;
      link.download = item.title?.[language] || "document";
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      let nextItem: NearbyItem = { ...item, title: { ...item.title, [language]: title } };

      if (file) {
        const document = await uploadFile(file);
        nextItem = { ...nextItem, photo: document.id, photoUrl: document.file };
      }

      const nextItems = existingItems.map((i, idx) => (idx === index ? nextItem : i));
      await updateWebsiteBuilding({ [fieldName]: nextItems.map(toPayloadItem) }, buildingId);

      if (file) {
        await deleteFile(item.photo);
        setFile(null);
      }

      onUpdated(index, nextItem);
      enqueueSnackbar("Объект успешно обновлён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const nextItems = existingItems.filter((_, idx) => idx !== index);
      await updateWebsiteBuilding({ [fieldName]: nextItems.map(toPayloadItem) }, buildingId);
      await deleteFile(item.photo);
      enqueueSnackbar("Объект успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted(index);
    } catch (err) {
      handleApiError(err);
      setDeleting(false);
    }
  };

  return (
    <Stack spacing={2} sx={cardSx}>
      {variant === "document" ? (
        <DocumentPicker
          fileName={title}
          onPickFile={() => fileInputRef.current?.click()}
          onFileChange={handleFileChange}
          fileInputRef={fileInputRef}
          onDownload={handleDownload}
        />
      ) : (
        <ItemImage
          imageUrl={imageUrl}
          onPickImage={() => fileInputRef.current?.click()}
          onImageFileChange={handleFileChange}
          fileInputRef={fileInputRef}
        />
      )}
      <BaseInputForm
        label="Название"
        fullWidth
        placeholder="Напишите"
        value={title}
        handleChange={(e) => setTitle(e.target.value)}
      />
      <Box sx={{ display: "flex", gap: "0.5rem" }}>
        <GreenButton
          label="Сохранить"
          onClick={handleUpdate}
          loading={updating}
          disabled={updating || deleting}
        />
        <RedButton
          label="Удалить"
          onClick={() => setConfirmOpen(true)}
          loading={deleting}
          disabled={deleting || updating}
        />
      </Box>

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={handleDelete}
        isDeleting={deleting}
        question="Вы уверены?"
        description="Вы действительно хотите удалить этот объект?"
      />
    </Stack>
  );
}

export default function AdditionalInfo({
  building,
  onUpdated,
  title,
  fieldName,
  variant = "image"
}: {
  building: any;
  onUpdated: () => void;
  title: string;
  fieldName: string;
  variant?: "image" | "document";
}) {
  const { language } = useSiteAdminContext();
  const [items, setItems] = useState<NearbyItem[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fieldValue = building[fieldName];

  useEffect(() => {
    const nextItems = (fieldValue || [])
      .map(normalizeCardItem)
      .filter((item: NearbyItem | null): item is NearbyItem => item !== null);
    setItems(nextItems);
  }, [fieldValue]);

  const scrollBy = (direction: 1 | -1) => {
    scrollRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  const handleCreated = (item: NearbyItem) => {
    setItems((prev) => [...prev, item]);
    onUpdated();
  };

  const handleUpdatedItem = (index: number, item: NearbyItem) => {
    setItems((prev) => prev.map((i, idx) => (idx === index ? item : i)));
    onUpdated();
  };

  const handleDeletedItem = (index: number) => {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
    onUpdated();
  };

  return (
    <Stack spacing={2}>
      <ContainerTitle title={title} base />

      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: "1.5rem",
          width: "100%",
          minWidth: 0,
          overflowX: "auto",
          paddingBottom: "0.5rem"
        }}
      >
        <CreateNearbyCard
          buildingId={building.id}
          fieldName={fieldName}
          existingItems={items}
          variant={variant}
          language={language.value}
          onCreated={handleCreated}
        />

        {items.map((item, index) => (
          <NearbyCard
            key={item.photo}
            item={item}
            index={index}
            buildingId={building.id}
            fieldName={fieldName}
            existingItems={items}
            variant={variant}
            language={language.value}
            onUpdated={handleUpdatedItem}
            onDeleted={handleDeletedItem}
          />
        ))}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
        <IconButton onClick={() => scrollBy(-1)} sx={{ border: "1px solid var(--mui-palette-grey-100)" }}>
          <ArrowLeft2Icon />
        </IconButton>
        <IconButton onClick={() => scrollBy(1)} sx={{ border: "1px solid var(--mui-palette-grey-100)" }}>
          <ArrowRight2Icon />
        </IconButton>
      </Box>
    </Stack>
  );
}
