/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { enqueueSnackbar } from "notistack";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import BaseText from "@/components/elements/Texts";
import { GreenButton } from "@/components/elements/buttons/Buttons";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import useHandleFiles from "@/hooks/useHandleFiles";
import handleApiError from "@/utils/handleApiError";
import {
  getWebsiteAbout,
  updateWebsiteAbout,
} from "@/services/website-about.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import Statistics, { StatItem } from "./StatisticsField";
import {
  GalleryPhoto,
  GallerySelect,
  normalizeGalleryPhoto,
} from "./GalleryShared";
import { MediaLinks } from "./BuildingForm";
import AboutGalleryField from "./AboutGalleryField";

const MAX_PHOTOS = 10;
const MAX_INTRO_PHOTOS = 5;
const MAX_TEAM_PHOTOS = 4;
const MAX_AWARDS_PHOTOS = 10;
const MAX_CERTIFICATES_PHOTOS = 10;
const MAX_LICENSES_PHOTOS = 10;

function getImageSrc(image: any): string | null {
  if (!image) return null;
  return typeof image === "string" ? image : image?.file || null;
}

function getMediaLink(link: any): string {
  if (typeof link === "string") return link;
  if (!link || typeof link !== "object") return "";

  const value =
    link.link ||
    link.url ||
    link.media_link ||
    link.src ||
    link.file ||
    link.value;

  return typeof value === "string" ? value : "";
}

function getStatisticsForLanguage(
  statistics: any,
  language: string,
): StatItem[] {
  const items = Array.isArray(statistics) ? statistics : statistics?.[language];

  if (!Array.isArray(items)) return [];

  return items.map((stat: any) => ({
    number: stat?.number || "",
    label:
      typeof stat?.label === "string"
        ? stat.label
        : stat?.label?.[language] || "",
  }));
}

function SingleImagePicker({
  label,
  imageUrl,
  onPickImage,
  onRemoveImage,
  fileInputRef,
  onImageFileChange,
}: {
  label: string;
  imageUrl: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <Stack spacing={1} sx={{ width: "220px" }}>
      <BaseText>{label}</BaseText>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "160px",
          borderRadius: "8px",
          background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Stack
          direction="row"
          spacing={0.5}
          sx={{ position: "absolute", bottom: "8px", right: "8px" }}
        >
          <IconButton
            onClick={onPickImage}
            size="small"
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <GalleryEdit width={18} height={18} />
          </IconButton>
          <IconButton
            onClick={onRemoveImage}
            size="small"
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <TrashIcon width={18} height={18} />
          </IconButton>
        </Stack>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={onImageFileChange}
        />
      </Box>
    </Stack>
  );
}

function buildPayload(
  values: Record<string, any>,
  language: string,
  aboutData?: Record<string, any> | null,
) {
  const existingStatistics = Array.isArray(aboutData?.statistics)
    ? aboutData.statistics
    : [];
  const statistics = (values.statistics || [])
    .map((stat: StatItem, index: number) => {
      if (!stat.number && !stat.label) return null;

      const existingLabel = existingStatistics[index]?.label;
      const label =
        existingLabel && typeof existingLabel === "object"
          ? existingLabel
          : {};

      return {
        ...existingStatistics[index],
        number: stat.number,
        label: { ...label, [language]: stat.label },
      };
    })
    .filter(Boolean);

  return {
    main_text: { ...aboutData?.main_text, [language]: values.main_text },
    description: { ...aboutData?.description, [language]: values.description },
    statistics,
    management_title_1: {
      ...aboutData?.management_title_1,
      [language]: values.management_title_1,
    },
    management_title_2: {
      ...aboutData?.management_title_2,
      [language]: values.management_title_2,
    },
    management_description_1: {
      ...aboutData?.management_description_1,
      [language]: values.management_description_1,
    },
    management_description_2: {
      ...aboutData?.management_description_2,
      [language]: values.management_description_2,
    },
    team_text: { ...aboutData?.team_text, [language]: values.team_text },
    media: (values.mediaLinks || [])
      .map(getMediaLink)
      .filter((link: string) => link.trim()),
  } as Record<string, unknown>;
}

export default function AboutUsContent() {
  const { language } = useSiteAdminContext();
  const { uploadFile, deleteFile } = useHandleFiles();

  const [pendingPhotos, setPendingPhotos] = useState<File[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [uploading, setUploading] = useState(false);

  const [introPendingPhotos, setIntroPendingPhotos] = useState<File[]>([]);
  const [introPhotos, setIntroPhotos] = useState<GalleryPhoto[]>([]);
  const [introUploading, setIntroUploading] = useState(false);

  const [teamPendingPhotos, setTeamPendingPhotos] = useState<File[]>([]);
  const [teamPhotos, setTeamPhotos] = useState<GalleryPhoto[]>([]);
  const [teamUploading, setTeamUploading] = useState(false);

  const [aboutData, setAboutData] = useState<Record<string, any> | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [managementImage1, setManagementImage1] = useState<File | null>(null);
  const [managementExistingImage1, setManagementExistingImage1] = useState<
    string | null
  >(null);
  const [managementImageRemoved1, setManagementImageRemoved1] = useState(false);
  const managementFileInputRef1 = useRef<HTMLInputElement>(null);
  const managementImageUrl1 = useMemo(() => {
    if (managementImage1) return URL.createObjectURL(managementImage1);
    return managementImageRemoved1 ? null : managementExistingImage1;
  }, [managementImage1, managementExistingImage1, managementImageRemoved1]);

  const [managementImage2, setManagementImage2] = useState<File | null>(null);
  const [managementExistingImage2, setManagementExistingImage2] = useState<
    string | null
  >(null);
  const [managementImageRemoved2, setManagementImageRemoved2] = useState(false);
  const managementFileInputRef2 = useRef<HTMLInputElement>(null);
  const managementImageUrl2 = useMemo(() => {
    if (managementImage2) return URL.createObjectURL(managementImage2);
    return managementImageRemoved2 ? null : managementExistingImage2;
  }, [managementImage2, managementExistingImage2, managementImageRemoved2]);

  const handleManagementImageChange1 = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setManagementImage1(file);
      setManagementImageRemoved1(false);
    }
  };

  const handleRemoveManagementImage1 = () => {
    setManagementImage1(null);
    setManagementImageRemoved1(true);
  };

  const handleManagementImageChange2 = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setManagementImage2(file);
      setManagementImageRemoved2(false);
    }
  };

  const handleRemoveManagementImage2 = () => {
    setManagementImage2(null);
    setManagementImageRemoved2(true);
  };

  const fetchAbout = async () => {
    try {
      const data = await getWebsiteAbout();
      setAboutData(data as unknown as Record<string, any>);
      const photos = ((data as any)?.gallery || [])
        .map(normalizeGalleryPhoto)
        .filter(
          (photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null,
        );
      setGalleryPhotos(photos);
      const intro = ((data as any)?.intro_photos || [])
        .map(normalizeGalleryPhoto)
        .filter(
          (photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null,
        );
      setIntroPhotos(intro);
      const team = ((data as any)?.team_photos || [])
        .map(normalizeGalleryPhoto)
        .filter(
          (photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null,
        );
      setTeamPhotos(team);
      setManagementExistingImage1(
        getImageSrc((data as any)?.management_photo_1),
      );
      setManagementExistingImage2(
        getImageSrc((data as any)?.management_photo_2),
      );
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const initialValues = useMemo(
    () => ({
      main_text: aboutData?.main_text?.[language.value] || "",
      description: aboutData?.description?.[language.value] || "",
      statistics: getStatisticsForLanguage(aboutData?.statistics, language.value)
        .length
        ? getStatisticsForLanguage(aboutData?.statistics, language.value)
        : [{ number: "", label: "" }],
      management_title_1: aboutData?.management_title_1?.[language.value] || "",
      management_title_2: aboutData?.management_title_2?.[language.value] || "",
      management_description_1:
        aboutData?.management_description_1?.[language.value] || "",
      management_description_2:
        aboutData?.management_description_2?.[language.value] || "",
      team_text: aboutData?.team_text?.[language.value] || "",
      mediaLinks: aboutData?.media?.length
        ? aboutData.media.map(getMediaLink).filter(Boolean)
        : [""],
    }),
    [aboutData, language.value],
  );

  const handleSave = async (values: Record<string, any>) => {
    try {
      setIsSaving(true);
      const data = buildPayload(values, language.value, aboutData);
      if (managementImage1) {
        const uploaded = await uploadFile(managementImage1);
        data.management_photo_1 = uploaded.id;
      } else if (managementImageRemoved1) {
        data.management_photo_1 = "";
      }
      if (managementImage2) {
        const uploaded = await uploadFile(managementImage2);
        data.management_photo_2 = uploaded.id;
      } else if (managementImageRemoved2) {
        data.management_photo_2 = "";
      }
      await updateWebsiteAbout(data);
      setManagementImage1(null);
      setManagementImageRemoved1(false);
      setManagementImage2(null);
      setManagementImageRemoved2(false);
      await fetchAbout();
      enqueueSnackbar("Данные успешно сохранены.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsSaving(false);
    }
  };

  const totalPhotos = pendingPhotos.length + galleryPhotos.length;

  const saveGallery = async (photos: GalleryPhoto[]) => {
    await updateWebsiteAbout({ gallery: photos.map((photo) => photo.id) });
  };

  const handlePhotosChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (totalPhotos + files.length > MAX_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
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

      const nextPhotos = galleryPhotos.filter((p) => p.id !== photo.id);
      await saveGallery(nextPhotos);
      setGalleryPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadPhotos = async () => {
    if (pendingPhotos.length === 0) return;

    setUploading(true);
    try {
      const uploaded = await Promise.all(
        pendingPhotos.map((file) => uploadFile(file)),
      );
      const nextPhotos = [
        ...galleryPhotos,
        ...uploaded.map((document) => ({
          id: document.id,
          file: document.file,
        })),
      ];
      await saveGallery(nextPhotos);
      setGalleryPhotos(nextPhotos);
      setPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setUploading(false);
    }
  };

  const totalIntroPhotos = introPendingPhotos.length + introPhotos.length;

  const saveIntroGallery = async (photos: GalleryPhoto[]) => {
    await updateWebsiteAbout({ intro_photos: photos.map((photo) => photo.id) });
  };

  const handleIntroPhotosChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (totalIntroPhotos + files.length > MAX_INTRO_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_INTRO_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      event.target.value = "";
      return;
    }

    setIntroPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    event.target.value = "";
  };

  const handleIntroPendingPhotoDelete = (index: number) => {
    setIntroPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleIntroGalleryPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = introPhotos.filter((p) => p.id !== photo.id);
      await saveIntroGallery(nextPhotos);
      setIntroPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadIntroPhotos = async () => {
    if (introPendingPhotos.length === 0) return;

    setIntroUploading(true);
    try {
      const uploaded = await Promise.all(
        introPendingPhotos.map((file) => uploadFile(file)),
      );
      const nextPhotos = [
        ...introPhotos,
        ...uploaded.map((document) => ({
          id: document.id,
          file: document.file,
        })),
      ];
      await saveIntroGallery(nextPhotos);
      setIntroPhotos(nextPhotos);
      setIntroPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setIntroUploading(false);
    }
  };

  const totalTeamPhotos = teamPendingPhotos.length + teamPhotos.length;

  const saveTeamGallery = async (photos: GalleryPhoto[]) => {
    await updateWebsiteAbout({ team_photos: photos.map((photo) => photo.id) });
  };

  const handleTeamPhotosChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (totalTeamPhotos + files.length > MAX_TEAM_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_TEAM_PHOTOS} фото`, {
        variant: "warning",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      event.target.value = "";
      return;
    }

    setTeamPendingPhotos((prev) => [...prev, ...Array.from(files)]);
    event.target.value = "";
  };

  const handleTeamPendingPhotoDelete = (index: number) => {
    setTeamPendingPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleTeamGalleryPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = teamPhotos.filter((p) => p.id !== photo.id);
      await saveTeamGallery(nextPhotos);
      setTeamPhotos(nextPhotos);
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleUploadTeamPhotos = async () => {
    if (teamPendingPhotos.length === 0) return;

    setTeamUploading(true);
    try {
      const uploaded = await Promise.all(
        teamPendingPhotos.map((file) => uploadFile(file)),
      );
      const nextPhotos = [
        ...teamPhotos,
        ...uploaded.map((document) => ({
          id: document.id,
          file: document.file,
        })),
      ];
      await saveTeamGallery(nextPhotos);
      setTeamPhotos(nextPhotos);
      setTeamPendingPhotos([]);
      enqueueSnackbar("Фото успешно загружены", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } catch (err) {
      handleApiError(err);
    } finally {
      setTeamUploading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <CardLayout>
        <FormikForm
          key={`${language.value}-${isLoaded ? "loaded" : "loading"}`}
          init={initialValues}
          handleSubmit={handleSave}
        >
          <Stack spacing={3}>
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <GreenButton
                type="submit"
                label="Сохранить"
                loading={isSaving}
                disabled={isSaving}
              />
            </Box>

            <Stack spacing={2}>
              <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                <Box sx={{ flex: 1, minWidth: "220px" }}>
                  <InputForm label="Главный текст" fullWidth name="main_text" />
                </Box>
                <Box sx={{ flex: 1, minWidth: "220px" }}>
                  <TextAreaForm label="Описание" fullWidth name="description" />
                </Box>
              </Box>
            </Stack>

            <GallerySelect
              title="Галерея"
              onPhotosChange={handlePhotosChange}
              onUploadPhotos={handleUploadPhotos}
              pendingPhotos={pendingPhotos}
              uploading={uploading}
              galleryPhotos={galleryPhotos}
              onGalleryPhotoDelete={handleGalleryPhotoDelete}
              onPendingPhotoDelete={handlePendingPhotoDelete}
              maxPhotos={MAX_PHOTOS}
            />

            <GallerySelect
              title="Фото (Интро)"
              onPhotosChange={handleIntroPhotosChange}
              onUploadPhotos={handleUploadIntroPhotos}
              pendingPhotos={introPendingPhotos}
              uploading={introUploading}
              galleryPhotos={introPhotos}
              onGalleryPhotoDelete={handleIntroGalleryPhotoDelete}
              onPendingPhotoDelete={handleIntroPendingPhotoDelete}
              maxPhotos={MAX_INTRO_PHOTOS}
            />

            <Stack spacing={2}>
              <ContainerTitle title="УПРАВЛЕНИЕ" base />
              <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                <Stack spacing={2} sx={{ flex: 1, minWidth: "280px" }}>
                  <SingleImagePicker
                    label="Фото 1"
                    imageUrl={managementImageUrl1}
                    onPickImage={() => managementFileInputRef1.current?.click()}
                    onRemoveImage={handleRemoveManagementImage1}
                    fileInputRef={managementFileInputRef1}
                    onImageFileChange={handleManagementImageChange1}
                  />
                  <InputForm
                    label="Имя/Должность 1"
                    fullWidth
                    name="management_title_1"
                  />
                  <TextAreaForm
                    label="Описание 1"
                    fullWidth
                    name="management_description_1"
                  />
                </Stack>

                <Stack spacing={2} sx={{ flex: 1, minWidth: "280px" }}>
                  <SingleImagePicker
                    label="Фото 2"
                    imageUrl={managementImageUrl2}
                    onPickImage={() => managementFileInputRef2.current?.click()}
                    onRemoveImage={handleRemoveManagementImage2}
                    fileInputRef={managementFileInputRef2}
                    onImageFileChange={handleManagementImageChange2}
                  />
                  <InputForm
                    label="Имя/Должность 2"
                    fullWidth
                    name="management_title_2"
                  />
                  <TextAreaForm
                    label="Описание 2"
                    fullWidth
                    name="management_description_2"
                  />
                </Stack>
              </Box>
            </Stack>

            <Stack spacing={2}>
              <ContainerTitle title="КОМАНДА" base />
              <Box sx={{ flex: 1, minWidth: "220px" }}>
                <TextAreaForm label="Текст" fullWidth name="team_text" />
              </Box>
              <GallerySelect
                title="Фото команды"
                onPhotosChange={handleTeamPhotosChange}
                onUploadPhotos={handleUploadTeamPhotos}
                pendingPhotos={teamPendingPhotos}
                uploading={teamUploading}
                galleryPhotos={teamPhotos}
                onGalleryPhotoDelete={handleTeamGalleryPhotoDelete}
                onPendingPhotoDelete={handleTeamPendingPhotoDelete}
                maxPhotos={MAX_TEAM_PHOTOS}
              />
            </Stack>

            <MediaLinks name="mediaLinks" />

            <AboutGalleryField
              title="Награды"
              fieldName="awards"
              initialPhotos={aboutData?.awards || []}
              maxPhotos={MAX_AWARDS_PHOTOS}
            />

            <AboutGalleryField
              title="Сертификаты"
              fieldName="certificates"
              initialPhotos={aboutData?.certificates || []}
              maxPhotos={MAX_CERTIFICATES_PHOTOS}
            />

            <AboutGalleryField
              title="Лицензии"
              fieldName="licenses"
              initialPhotos={aboutData?.licenses || []}
              maxPhotos={MAX_LICENSES_PHOTOS}
            />

            <Statistics name="statistics" />
          </Stack>
        </FormikForm>
      </CardLayout>
    </Stack>
  );
}
