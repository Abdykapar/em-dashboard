/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteBuilding,
  updateWebsiteBuilding,
  deleteWebsiteBuilding
} from "@/services/website-building.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";
import { enqueueSnackbar } from "notistack";
import BaseText from "../elements/Texts";
import { GalleryPhoto, GallerySelect, normalizeGalleryPhoto } from "./GalleryShared";
import handleApiError from "@/utils/handleApiError";
import * as yup from "yup";
import TextAreaForm from "../elements/forms/TextAreaForm";
import MultiSelectForm from "../elements/forms/MultiSelectForm";
import SelectForm from "../elements/forms/SelectForm";
import { useFormikContext } from "formik";
import AdditionalInfo from "./AdditionalInfo";

export const emptyBuildingValues = {
  name: "",
  handover: "",
  status: "",
  city: "",
  locationLink: "",
  apartmentsLeft: "",
  advantages: [] as string[],
  mediaLinks: [""],
  description_info: [] as DescriptionInfoItem[],
  description_title: "",
  description_text: "",
  hero_text: "",
  hero_description: "",
  data_source: ""
};

const ADVANTAGE_OPTIONS = [
  { value: "closed_yard", label: "Закрытый Двор" },
  { value: "playground", label: "Детская площадка" },
  { value: "sports_ground", label: "Спортивная площадка" },
  { value: "soundproofing", label: "Шумоизоляция" },
  { value: "access_control_security_system", label: "Система контроля  доступа и безопасности" },
  { value: "underground_parking", label: "Подземный паркинг" },
  { value: "high_speed_elevator", label: "Скоростной лифт" },
  { value: "gasification", label: "Газификация" }
];

export function getImageSrc(image: any): string | null {
  if (!image) return null;
  return typeof image === "string" ? image : image?.file || null;
}

const MAX_PHOTOS = 5;
const MAX_GALLERY_PHOTOS = 10;

function LocationMapPreview() {
  const { values } = useFormikContext<Record<string, any>>();
  const link = values.locationLink;

  return (
    <Box sx={{ flex: 1, minWidth: "260px" }}>
      {link ? (
        <Box
          component="iframe"
          src={link}
          sx={{ width: "100%", height: "220px", border: "none", borderRadius: "8px" }}
        />
      ) : (
        <Box
          sx={{
            width: "100%",
            height: "220px",
            borderRadius: "8px",
            backgroundColor: "var(--mui-palette-background-paper)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "1rem"
          }}
        >
          <BaseText>Вставьте ссылку на карту, чтобы увидеть превью</BaseText>
        </Box>
      )}
    </Box>
  );
}

export function MediaLinks({ name }: { name: string }) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const links: string[] = values[name];
  const onLinksChange = (newLinks: string[]) => setFieldValue(name, newLinks);

  return (
    <Stack spacing={2}>
      <ContainerTitle title="Ссылки на YouTube" base />
      {links?.map((link, index) => (
        <Box key={index} sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}>
          <BaseInputForm
            label="Ссылка"
            fullWidth
            placeholder="https://youtube.com/..."
            value={link}
            handleChange={(e) => {
              const newLinks = [...links];
              newLinks[index] = e.target.value;
              onLinksChange(newLinks);
            }}
          />
          {index > 0 && (
            <IconButton
              onClick={() => {
                const newLinks = links.filter((_, i) => i !== index);
                onLinksChange(newLinks);
              }}
              size="small"
              disabled={links.length <= 1}
            >
              <TrashIcon />
            </IconButton>
          )}
        </Box>
      ))}
      <Box sx={{ display: "flex", gap: "1rem" }}>
        <IconButton onClick={() => onLinksChange([...links, ""])} size="small">
          <PlusIcon />
        </IconButton>
      </Box>
    </Stack>
  );
}

const DESCRIPTION_INFO_LANGUAGES = ["ru", "ky", "en"];

export type DescriptionInfoItem = Record<string, string>;

/**
 * Normalizes description_info into an array of translated tags:
 *   [{ ky: "test", ru: "тест" }, { ky: "экинчи", ru: "второй" }]
 * Also accepts legacy shapes: { ru: string[], ky: string[] } (zipped by index),
 * and corrupted ones like { 0: { ky: "gg" }, ky: ["rrr"] }.
 */
function normalizeDescriptionInfo(raw: unknown): DescriptionInfoItem[] {
  if (!raw || typeof raw !== "object") return [];

  const items: DescriptionInfoItem[] = [];
  const zipped: DescriptionInfoItem[] = [];

  const toItem = (obj: Record<string, unknown>) => {
    const item: DescriptionInfoItem = {};
    DESCRIPTION_INFO_LANGUAGES.forEach((lang) => {
      const value = obj[lang];
      if (typeof value === "string" && value.trim()) item[lang] = value.trim();
    });
    if (Object.keys(item).length) items.push(item);
  };

  const entries: [string, unknown][] = Array.isArray(raw)
    ? raw.map((value, index) => [String(index), value])
    : Object.entries(raw as Record<string, unknown>);

  entries.forEach(([key, value]) => {
    if (DESCRIPTION_INFO_LANGUAGES.includes(key) && Array.isArray(value)) {
      value.forEach((text, index) => {
        if (typeof text !== "string" || !text.trim()) return;
        zipped[index] = { ...zipped[index], [key]: text.trim() };
      });
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      toItem(value as Record<string, unknown>);
    }
  });

  return [...items, ...zipped.filter(Boolean)];
}

/** Payload format: every item has all languages ("" when missing); no items -> "". */
function serializeDescriptionInfo(items: unknown): DescriptionInfoItem[] | "" {
  const cleaned = (Array.isArray(items) ? items : [])
    .map((item: DescriptionInfoItem) =>
      Object.fromEntries(
        DESCRIPTION_INFO_LANGUAGES.map((lang) => [lang, (item?.[lang] || "").trim()])
      )
    )
    .filter((item) => Object.values(item).some(Boolean));
  return cleaned.length ? cleaned : "";
}

function TagsInput({ name }: { name: string }) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const { language } = useSiteAdminContext();
  const lang = language.value;
  const items: DescriptionInfoItem[] = Array.isArray(values[name]) ? values[name] : [];
  const [input, setInput] = useState("");

  const addTag = () => {
    const trimmed = input.trim();
    if (trimmed) setFieldValue(name, [...items, { [lang]: trimmed }]);
    setInput("");
  };

  const updateTag = (index: number, text: string) => {
    setFieldValue(
      name,
      items.map((item, i) => (i === index ? { ...item, [lang]: text } : item))
    );
  };

  const removeTag = (index: number) => {
    setFieldValue(
      name,
      items.filter((_, i) => i !== index)
    );
  };

  // Show another language's text as a hint when this one isn't translated yet.
  const hintFor = (item: DescriptionInfoItem) =>
    DESCRIPTION_INFO_LANGUAGES.filter((l) => l !== lang)
      .map((l) => item[l])
      .find(Boolean) || "Напишите";

  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
        <BaseInputForm
          label="Теги"
          fullWidth
          placeholder="Напишите и нажмите Enter"
          value={input}
          handleChange={(e) => setInput(e.target.value)}
          inputProps={{
            onKeyDown: (e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }
          }}
        />
        <IconButton onClick={addTag} size="small">
          <PlusIcon />
        </IconButton>
      </Box>
      {items.map((item, index) => (
        <Box key={index} sx={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <BaseInputForm
            fullWidth
            placeholder={hintFor(item)}
            value={item[lang] || ""}
            handleChange={(e) => updateTag(index, e.target.value)}
          />
          <IconButton onClick={() => removeTag(index)} size="small">
            <TrashIcon />
          </IconButton>
        </Box>
      ))}
    </Stack>
  );
}

function BuildingFormFields({
  imageUrl,
  onPickImage,
  onRemoveImage,
  fileInputRef,
  onImageFileChange,
  descriptionPendingPhotos,
  descriptionPhotos,
  descriptionUploading,
  onDescriptionPhotosChange,
  onDescriptionPendingPhotoDelete,
  onDescriptionPhotoDelete,
  onDescriptionUploadPhotos,
  galleryPendingPhotos,
  galleryPhotos,
  galleryUploading,
  onGalleryPhotosChange,
  onGalleryPendingPhotoDelete,
  onGalleryPhotoDelete,
  onGalleryUploadPhotos,
  masterPlanImageUrl,
  onPickMasterPlanImage,
  onRemoveMasterPlanImage,
  masterPlanFileInputRef,
  onMasterPlanImageFileChange,
  buildingOptions
}: {
  imageUrl: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  descriptionPendingPhotos: File[];
  descriptionPhotos: GalleryPhoto[];
  descriptionUploading?: boolean;
  onDescriptionPhotosChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDescriptionPendingPhotoDelete: (index: number) => void;
  onDescriptionPhotoDelete?: (photo: GalleryPhoto) => void;
  onDescriptionUploadPhotos?: () => void;
  galleryPendingPhotos: File[];
  galleryPhotos: GalleryPhoto[];
  galleryUploading?: boolean;
  onGalleryPhotosChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGalleryPendingPhotoDelete: (index: number) => void;
  onGalleryPhotoDelete?: (photo: GalleryPhoto) => void;
  onGalleryUploadPhotos?: () => void;
  masterPlanImageUrl: string | null;
  onPickMasterPlanImage: () => void;
  onRemoveMasterPlanImage: () => void;
  masterPlanFileInputRef: React.RefObject<HTMLInputElement | null>;
  onMasterPlanImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  buildingOptions: { value: string; label: string }[];
}) {
  return (
    <Stack spacing={2}>
      <Box sx={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        <Stack spacing={1} sx={{ width: "240px" }}>
          <Box
            onClick={onPickImage}
            sx={{
              position: "relative",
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
        <Stack spacing={2} sx={{ flex: 1 }}>
          <InputForm label="Заголовок" fullWidth placeholder="Напишите" name="hero_text" />
          <TextAreaForm label="Текст" fullWidth placeholder="Напишите" name="hero_description" />
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          minWidth: "260px"
        }}
      >
        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <InputForm label="Наименование объекта" fullWidth placeholder="Напишите" name="name" />
          <SelectForm
            label="Объект"
            fullWidth
            placeholder="Выберите"
            name="data_source"
            options={buildingOptions}
          />
          <InputForm label="Здача" fullWidth placeholder="Напишите" name="handover" />
          <InputForm label="Город" fullWidth placeholder="Напишите" name="city" />
          <TagsInput name="description_info" />
        </Stack>
        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <InputForm label="Статус" fullWidth placeholder="Напишите" name="status" />
          <InputForm label="Осталось квартир" fullWidth name="apartmentsLeft" />
        </Stack>
      </Box>
      <Stack spacing={2}>
        <ContainerTitle title="ЛОКАЦИЯ" base />
        <Box sx={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
            <TextAreaForm label="Адрес(Текст)" fullWidth name="location_text" />
            <InputForm
              label="Ссылка на карту (2GIS)"
              fullWidth
              placeholder="Вставьте ссылку для встраивания карты с widgets.2gis.com"
              name="locationLink"
            />
          </Stack>
          <LocationMapPreview />
        </Box>
      </Stack>
      <MultiSelectForm
        label="Преимущества"
        fullWidth
        placeholder="Выберите"
        name="advantages"
        options={ADVANTAGE_OPTIONS}
      />
      <MediaLinks name="mediaLinks" />
      <Stack spacing={2}>
        <ContainerTitle title="ГЕНЕРАЛЬНЫЙ ПЛАН (БЛОКИ)" base />
        <Box
          onClick={onPickMasterPlanImage}
          sx={{
            position: "relative",
            width: "100%",
            height: "240px",
            borderRadius: "8px",
            background: masterPlanImageUrl ? `url(${masterPlanImageUrl})` : "#AEADAD",
            backgroundSize: "cover",
            backgroundPosition: "center",
            cursor: "pointer"
          }}
        >
          <input
            ref={masterPlanFileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={onMasterPlanImageFileChange}
          />
        </Box>
        <Box sx={{ display: "flex", gap: "0.5rem" }}>
          <IconButton
            size="small"
            onClick={onPickMasterPlanImage}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <GalleryEdit width={18} height={18} />
          </IconButton>
          <IconButton
            size="small"
            onClick={onRemoveMasterPlanImage}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <TrashIcon width={18} height={18} />
          </IconButton>
        </Box>
      </Stack>
      <Stack spacing={2}>
        <ContainerTitle title="О ЖИЛОМ КОМПЛЕКСЕ" base />
        <TextAreaForm label="Текст" fullWidth placeholder="Напишите" name="description_text" />
      </Stack>
      <GallerySelect
        title="Галерея(О ЖИЛОМ КОМПЛЕКСЕ)"
        onPhotosChange={onDescriptionPhotosChange}
        onUploadPhotos={onDescriptionUploadPhotos}
        pendingPhotos={descriptionPendingPhotos}
        uploading={descriptionUploading}
        galleryPhotos={descriptionPhotos}
        onGalleryPhotoDelete={onDescriptionPhotoDelete}
        onPendingPhotoDelete={onDescriptionPendingPhotoDelete}
        maxPhotos={MAX_PHOTOS}
      />
      <GallerySelect
        title="Галерея"
        onPhotosChange={onGalleryPhotosChange}
        onUploadPhotos={onGalleryUploadPhotos}
        pendingPhotos={galleryPendingPhotos}
        uploading={galleryUploading}
        galleryPhotos={galleryPhotos}
        onGalleryPhotoDelete={onGalleryPhotoDelete}
        onPendingPhotoDelete={onGalleryPendingPhotoDelete}
        maxPhotos={MAX_GALLERY_PHOTOS}
      />
    </Stack>
  );
}

function buildPayload(values: Record<string, any>, language: string, building?: Record<string, any>) {
  return {
    name: { ...building?.name, [language]: values.name },
    handover: { ...building?.handover, [language]: values.handover },
    status: { ...building?.status, [language]: values.status },
    city: { ...building?.city, [language]: values.city },
    location_link: values.locationLink,
    location_text: { ...building?.location_text, [language]: values.location_text },
    apartments_left: Number(values.apartmentsLeft) || 0,
    advantages: (values.advantages || []).map((icon: string) => ({ icon })),
    media_links: (values.mediaLinks || []).filter((link: string) => link.trim()),
    description_info: serializeDescriptionInfo(values.description_info),
    description_title: { ...building?.description_title, [language]: values.description_title },
    description_text: { ...building?.description_text, [language]: values.description_text },
    hero_text: { ...building?.hero_text, [language]: values.hero_text },
    hero_description: { ...building?.hero_description, [language]: values.hero_description },
    data_source: values.data_source || ""
  } as Record<string, unknown>;
}

const schema = yup.object().shape({
  name: yup.string().required("Обязательное поле"),
  handover: yup.string(),
  city: yup.string(),
  apartmentsLeft: yup.string(),
  status: yup.string()
});

export function BuildingCreateForm({
  onCreated,
  buildingOptions
}: {
  onCreated: () => void;
  buildingOptions: { value: string; label: string }[];
}) {
  const { language } = useSiteAdminContext();
  const { uploadFile } = useHandleFiles();
  const [image, setImage] = useState<File | null>(null);
  const [pendingPhotos, setPendingPhotos] = useState<File[]>([]);
  const [creating, setCreating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageUrl = image ? URL.createObjectURL(image) : null;

  const [galleryPendingPhotos, setGalleryPendingPhotos] = useState<File[]>([]);

  const [masterPlanImage, setMasterPlanImage] = useState<File | null>(null);
  const masterPlanFileInputRef = useRef<HTMLInputElement>(null);
  const masterPlanImageUrl = masterPlanImage ? URL.createObjectURL(masterPlanImage) : null;

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  const handleMasterPlanImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setMasterPlanImage(file);
  };

  const handlePhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (pendingPhotos.length + files.length > MAX_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      e.target.value = "";
      return;
    }

    setPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    e.target.value = "";
  };

  const handlePendingPhotoDelete = (index: number) => {
    setPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGalleryPhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (galleryPendingPhotos.length + files.length > MAX_GALLERY_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_GALLERY_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      e.target.value = "";
      return;
    }

    setGalleryPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    e.target.value = "";
  };

  const handleGalleryPendingPhotoDelete = (index: number) => {
    setGalleryPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreate = async (values: Record<string, any>, { resetForm }: any) => {
    try {
      setCreating(true);
      const data = buildPayload(values, language.value);
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.hero_image = uploadedDocument.id;
      }
      if (pendingPhotos.length > 0) {
        const uploaded = await Promise.all(pendingPhotos.map((file) => uploadFile(file)));
        data.description_photos = uploaded.map((document) => document.id);
      }
      if (galleryPendingPhotos.length > 0) {
        const uploaded = await Promise.all(galleryPendingPhotos.map((file) => uploadFile(file)));
        data.gallery = uploaded.map((document) => document.id);
      }
      if (masterPlanImage) {
        const uploadedDocument = await uploadFile(masterPlanImage);
        data.master_plan = uploadedDocument.id;
      }
      await createWebsiteBuilding(data);
      enqueueSnackbar("Объект успешно создан.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      resetForm();
      setImage(null);
      setPendingPhotos([]);
      setGalleryPendingPhotos([]);
      setMasterPlanImage(null);
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании объекта.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <FormikForm init={emptyBuildingValues} schema={schema} handleSubmit={handleCreate}>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <GreenButton type="submit" label="Создать" loading={creating} disabled={creating} />
        </Box>
        <BuildingFormFields
          imageUrl={imageUrl}
          onPickImage={() => fileInputRef.current?.click()}
          onRemoveImage={() => setImage(null)}
          fileInputRef={fileInputRef}
          onImageFileChange={handleImageFileChange}
          descriptionPendingPhotos={pendingPhotos}
          descriptionPhotos={[]}
          onDescriptionPhotosChange={handlePhotosChange}
          onDescriptionPendingPhotoDelete={handlePendingPhotoDelete}
          galleryPendingPhotos={galleryPendingPhotos}
          galleryPhotos={[]}
          onGalleryPhotosChange={handleGalleryPhotosChange}
          onGalleryPendingPhotoDelete={handleGalleryPendingPhotoDelete}
          masterPlanImageUrl={masterPlanImageUrl}
          onPickMasterPlanImage={() => masterPlanFileInputRef.current?.click()}
          onRemoveMasterPlanImage={() => setMasterPlanImage(null)}
          masterPlanFileInputRef={masterPlanFileInputRef}
          onMasterPlanImageFileChange={handleMasterPlanImageFileChange}
          buildingOptions={buildingOptions}
        />
      </Stack>
    </FormikForm>
  );
}

export function BuildingEditForm({
  building,
  onUpdated,
  onDeleted,
  buildingOptions
}: {
  building: any;
  onUpdated: () => void;
  onDeleted: () => void;
  buildingOptions: { value: string; label: string }[];
}) {
  const { language } = useSiteAdminContext();
  const { uploadFile, deleteFile } = useHandleFiles();
  const [image, setImage] = useState<File | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingPhotos, setPendingPhotos] = useState<File[]>([]);
  const [descriptionPhotos, setDescriptionPhotos] = useState<GalleryPhoto[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [galleryPendingPhotos, setGalleryPendingPhotos] = useState<File[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [uploadingGalleryPhotos, setUploadingGalleryPhotos] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [masterPlanImage, setMasterPlanImage] = useState<File | null>(null);
  const [masterPlanImageRemoved, setMasterPlanImageRemoved] = useState(false);
  const masterPlanFileInputRef = useRef<HTMLInputElement>(null);

  const existingImage = getImageSrc(building.hero_image);
  const imageUrl = image ? URL.createObjectURL(image) : imageRemoved ? null : existingImage;

  const existingMasterPlanImage = getImageSrc(building.master_plan);
  const masterPlanImageUrl = masterPlanImage
    ? URL.createObjectURL(masterPlanImage)
    : masterPlanImageRemoved
      ? null
      : existingMasterPlanImage;

  const initialValues = useMemo(
    () => ({
      name: building.name?.[language.value] || "",
      handover: building.handover?.[language.value] || "",
      status: building.status?.[language.value] || "",
      city: building.city?.[language.value] || "",
      locationLink: building.location_link || "",
      apartmentsLeft: building.apartments_left != null ? String(building.apartments_left) : "",
      advantages: (building.advantages || [])
        .map((a: any) => (typeof a === "string" ? a : a?.icon))
        .filter(Boolean),
      mediaLinks: building.media_links?.length ? building.media_links : [""],
      description_info: normalizeDescriptionInfo(building.description_info),
      description_title: building.description_title?.[language.value] || "",
      description_text: building.description_text?.[language.value] || "",
      hero_text: building.hero_text?.[language.value] || "",
      hero_description: building.hero_description?.[language.value] || "",
      data_source: building.data_source || ""
    }),
    [building, language.value]
  );

  useEffect(() => {
    const photos = (building.description_photos || [])
      .map(normalizeGalleryPhoto)
      .filter((photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null);
    setDescriptionPhotos(photos);
  }, [building.description_photos]);

  useEffect(() => {
    const photos = (building.gallery || [])
      .map(normalizeGalleryPhoto)
      .filter((photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null);
    setGalleryPhotos(photos);
  }, [building.gallery]);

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

  const handleMasterPlanImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMasterPlanImage(file);
      setMasterPlanImageRemoved(false);
    }
  };

  const handleRemoveMasterPlanImage = () => {
    setMasterPlanImage(null);
    setMasterPlanImageRemoved(true);
  };

  const saveDescriptionPhotos = async (photos: GalleryPhoto[]) => {
    await updateWebsiteBuilding({ description_photos: photos.map((photo) => photo.id) }, building.id);
  };

  const saveGalleryPhotos = async (photos: GalleryPhoto[]) => {
    await updateWebsiteBuilding({ gallery: photos.map((photo) => photo.id) }, building.id);
  };

  const handlePhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (pendingPhotos.length + descriptionPhotos.length + files.length > MAX_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      e.target.value = "";
      return;
    }

    setPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    e.target.value = "";
  };

  const handlePendingPhotoDelete = (index: number) => {
    setPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDescriptionPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = descriptionPhotos.filter((p) => p.id !== photo.id);
      await saveDescriptionPhotos(nextPhotos);
      setDescriptionPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadPhotos = async () => {
    if (pendingPhotos.length === 0) return;

    setUploadingPhotos(true);
    try {
      const uploaded = await Promise.all(pendingPhotos.map((file) => uploadFile(file)));
      const nextPhotos = [
        ...descriptionPhotos,
        ...uploaded.map((document) => ({ id: document.id, file: document.file }))
      ];
      await saveDescriptionPhotos(nextPhotos);
      setDescriptionPhotos(nextPhotos);
      setPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleGalleryPhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (galleryPendingPhotos.length + galleryPhotos.length + files.length > MAX_GALLERY_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_GALLERY_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      e.target.value = "";
      return;
    }

    setGalleryPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    e.target.value = "";
  };

  const handleGalleryPendingPhotoDelete = (index: number) => {
    setGalleryPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleGalleryPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = galleryPhotos.filter((p) => p.id !== photo.id);
      await saveGalleryPhotos(nextPhotos);
      setGalleryPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadGalleryPhotos = async () => {
    if (galleryPendingPhotos.length === 0) return;

    setUploadingGalleryPhotos(true);
    try {
      const uploaded = await Promise.all(galleryPendingPhotos.map((file) => uploadFile(file)));
      const nextPhotos = [
        ...galleryPhotos,
        ...uploaded.map((document) => ({ id: document.id, file: document.file }))
      ];
      await saveGalleryPhotos(nextPhotos);
      setGalleryPhotos(nextPhotos);
      setGalleryPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setUploadingGalleryPhotos(false);
    }
  };

  const handleUpdate = async (values: Record<string, any>) => {
    try {
      setUpdating(true);
      const data = buildPayload(values, language.value, building);
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.hero_image = uploadedDocument.id;
      } else if (imageRemoved) {
        data.hero_image = "";
      }
      if (masterPlanImage) {
        const uploadedDocument = await uploadFile(masterPlanImage);
        data.master_plan = uploadedDocument.id;
      } else if (masterPlanImageRemoved) {
        data.master_plan = "";
      }
      await updateWebsiteBuilding(data, building.id);
      setImage(null);
      setImageRemoved(false);
      setMasterPlanImage(null);
      setMasterPlanImageRemoved(false);
      enqueueSnackbar("Объект успешно обновлён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении объекта.", {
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
      await deleteWebsiteBuilding(building.id);
      enqueueSnackbar("Объект успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении объекта.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <Box>
      <FormikForm key={`${building.id}-${language.value}`} init={initialValues} handleSubmit={handleUpdate}>
        <Stack spacing={2}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <RedButton
              label="Удалить"
              onClick={() => setConfirmOpen(true)}
              loading={deleting}
              disabled={deleting || updating}
            />
            <GreenButton type="submit" label="Сохранить" loading={updating} disabled={updating || deleting} />
          </Box>
          <BuildingFormFields
            imageUrl={imageUrl}
            onPickImage={() => fileInputRef.current?.click()}
            onRemoveImage={handleRemoveImage}
            fileInputRef={fileInputRef}
            onImageFileChange={handleImageFileChange}
            descriptionPendingPhotos={pendingPhotos}
            descriptionPhotos={descriptionPhotos}
            descriptionUploading={uploadingPhotos}
            onDescriptionPhotosChange={handlePhotosChange}
            onDescriptionPendingPhotoDelete={handlePendingPhotoDelete}
            onDescriptionPhotoDelete={handleDescriptionPhotoDelete}
            onDescriptionUploadPhotos={handleUploadPhotos}
            galleryPendingPhotos={galleryPendingPhotos}
            galleryPhotos={galleryPhotos}
            galleryUploading={uploadingGalleryPhotos}
            onGalleryPhotosChange={handleGalleryPhotosChange}
            onGalleryPendingPhotoDelete={handleGalleryPendingPhotoDelete}
            onGalleryPhotoDelete={handleGalleryPhotoDelete}
            onGalleryUploadPhotos={handleUploadGalleryPhotos}
            masterPlanImageUrl={masterPlanImageUrl}
            onPickMasterPlanImage={() => masterPlanFileInputRef.current?.click()}
            onRemoveMasterPlanImage={handleRemoveMasterPlanImage}
            masterPlanFileInputRef={masterPlanFileInputRef}
            onMasterPlanImageFileChange={handleMasterPlanImageFileChange}
            buildingOptions={buildingOptions}
          />
        </Stack>
      </FormikForm>

      <Box sx={{ marginTop: "1rem" }}>
        <AdditionalInfo
          key={`nearby-${language.value}`}
          title="ЧТО РЯДОМ?"
          fieldName="nearby"
          building={building}
          onUpdated={onUpdated}
        />
      </Box>

      <Box sx={{ marginTop: "1rem" }}>
        <AdditionalInfo
          key={`construction_reports-${language.value}`}
          title="ОТЧЕТ СТРОИТЕЛЬСТВО"
          fieldName="construction_reports"
          building={building}
          onUpdated={onUpdated}
        />
      </Box>

      <Box sx={{ marginTop: "1rem" }}>
        <AdditionalInfo
          key={`documents-${language.value}`}
          title="Документы"
          fieldName="documents"
          building={building}
          onUpdated={onUpdated}
          variant="document"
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
    </Box>
  );
}
