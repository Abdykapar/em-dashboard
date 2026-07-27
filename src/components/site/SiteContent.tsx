/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { useFormikContext } from "formik";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import InputForm from "@/components/elements/forms/InputForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import BaseText from "@/components/elements/Texts";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import NewsBlock from "@/components/site/NewsBlock";
import ReviewsBlock from "@/components/site/ReviewsBlock";
import PlusIcon from "../icons/PlusIcon";
import { GreenButton } from "../elements/buttons/Buttons";
import { getWebsiteHome, updateWebsiteHome } from "@/services/website.service";
import { enqueueSnackbar } from "notistack";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";
import * as yup from "yup";
import TextAreaForm from "../elements/forms/TextAreaForm";
import { GalleryPhoto, GallerySelect, normalizeGalleryPhoto } from "./GalleryShared";
import handleApiError from "@/utils/handleApiError";
import Statistics, { StatItem } from "./StatisticsField";

interface MainFormValues {
  main_text: string;
  main_description: string;
  phones: string[];
  socials: {
    whatsapp: string;
    facebook: string;
    instagram: string;
    telegram: string;
  };
  statistics: StatItem[];
  contacts_phone_1: string;
  contacts_phone_2: string;
  contacts_title_1: string;
  contacts_title_2: string;
  contacts_text_1: string;
  contacts_text_2: string;
}

const schema = yup.object().shape({
  main_text: yup.string().required("Обязательное поле"),
  main_description: yup.string().required("Обязательное поле"),
  phones: yup.array().of(yup.string()).max(3, "Максимум три номера телефона"),
  socials: yup.object().shape({
    whatsapp: yup.string(),
    facebook: yup.string(),
    instagram: yup.string(),
    telegram: yup.string()
  }),
  statistics: yup
    .array()
    .of(
      yup.object().shape({
        number: yup.string(),
        text: yup.string()
      })
    )
    .max(5, "Максимум пять элементов статистики"),
  contacts_phone_1: yup.string(),
  contacts_phone_2: yup.string(),
  contacts_title_1: yup.string(),
  contacts_title_2: yup.string(),
  contacts_text_1: yup.string(),
  contacts_text_2: yup.string()
});

function PhoneNumbers({ name }: { name: string }) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const phones: string[] = values[name];
  const onPhonesChange = (newPhones: string[]) => setFieldValue(name, newPhones);

  return (
    <Stack spacing={2}>
      {phones.map((phone, index) => (
        <Box key={index} sx={{ display: "flex", alignItems: "flex-end", gap: "1rem" }}>
          <BaseInputForm
            label="Номер телефона"
            fullWidth
            value={phone}
            handleChange={(e) => {
              const newPhones = [...phones];
              newPhones[index] = e.target.value;
              onPhonesChange(newPhones);
            }}
          />
          {index > 0 && (
            <IconButton
              onClick={() => {
                const newPhones = phones.filter((_, i) => i !== index);
                onPhonesChange(newPhones);
              }}
              size="small"
              disabled={phones.length <= 1}
            >
              <TrashIcon />
            </IconButton>
          )}
        </Box>
      ))}
      {phones.length < 3 && (
        <Box sx={{ display: "flex", gap: "1rem" }}>
          <IconButton
            onClick={() => onPhonesChange([...phones, ""])}
            size="small"
            disabled={phones.length >= 3}
          >
            <PlusIcon />
          </IconButton>
        </Box>
      )}
    </Stack>
  );
}

export default function SiteContent() {
  const { language } = useSiteAdminContext();

  const [siteData, setSiteData] = useState<Record<string, any> | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const [image, setImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [imageRemoved, setImageRemoved] = useState(false);
  const imageUrl = useMemo(() => {
    if (image) return URL.createObjectURL(image);
    return imageRemoved ? null : existingImage;
  }, [image, existingImage, imageRemoved]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { uploadFile, deleteFile } = useHandleFiles();

  const [pendingPhotos, setPendingPhotos] = useState<File[]>([]);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const fetchData = async () => {
    try {
      const data = await getWebsiteHome();
      setSiteData(data as unknown as Record<string, any>);
      const mainImage = (data as any)?.main_image;
      setExistingImage(typeof mainImage === "string" ? mainImage : mainImage?.file || null);
      const photos = ((data as any)?.photos || [])
        .map(normalizeGalleryPhoto)
        .filter((photo: GalleryPhoto | null): photo is GalleryPhoto => photo !== null);
      setGalleryPhotos(photos);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const MAX_SITE_PHOTOS = 10;

  const savePhotos = async (photos: GalleryPhoto[]) => {
    await updateWebsiteHome({ photos: photos.map((photo) => photo.id) });
  };

  const handlePhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (pendingPhotos.length + galleryPhotos.length + files.length > MAX_SITE_PHOTOS) {
      enqueueSnackbar(`Вы можете загрузить не более ${MAX_SITE_PHOTOS} фото`, {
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

  const handleGalleryPhotoDelete = async (photo: GalleryPhoto) => {
    try {
      const success = await deleteFile(photo.id);
      if (!success) return;

      const nextPhotos = galleryPhotos.filter((p) => p.id !== photo.id);
      await savePhotos(nextPhotos);
      setGalleryPhotos(nextPhotos);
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
        ...galleryPhotos,
        ...uploaded.map((document) => ({ id: document.id, file: document.file }))
      ];
      await savePhotos(nextPhotos);
      setGalleryPhotos(nextPhotos);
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

  const initialValues: MainFormValues = useMemo(
    () => ({
      main_text: siteData?.main_text?.[language.value] || "",
      main_description: siteData?.main_description?.[language.value] || "",
      phones: siteData?.phones?.length ? siteData.phones : [""],
      socials: {
        whatsapp: siteData?.socials?.whatsapp || "",
        facebook: siteData?.socials?.facebook || "",
        instagram: siteData?.socials?.instagram || "",
        telegram: siteData?.socials?.telegram || ""
      },
      statistics: siteData?.statistics?.length ? siteData.statistics : [{ number: "", text: "" }],
      contacts_phone_1: siteData?.contacts_phone_1 || "",
      contacts_phone_2: siteData?.contacts_phone_2 || "",
      contacts_title_1: siteData?.contacts_title_1?.[language.value] || "",
      contacts_title_2: siteData?.contacts_title_2?.[language.value] || "",
      contacts_text_1: siteData?.contacts_text_1?.[language.value] || "",
      contacts_text_2: siteData?.contacts_text_2?.[language.value] || ""
    }),
    [siteData, language.value]
  );

  const handlePickImage = () => fileInputRef.current?.click();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (values: MainFormValues) => {
    try {
      setIsSaving(true);
      const data: Record<string, unknown> = {
        main_text: { ...siteData?.main_text, [language.value]: values.main_text },
        main_description: { ...siteData?.main_description, [language.value]: values.main_description },
        phones: values.phones.filter((i) => i),
        socials: {
          whatsapp: values.socials.whatsapp,
          facebook: values.socials.facebook,
          instagram: values.socials.instagram,
          telegram: values.socials.telegram
        },
        statistics: values.statistics.filter((i) => i.number || i.label),
        contacts_phone_1: values.contacts_phone_1,
        contacts_phone_2: values.contacts_phone_2,
        contacts_title_1: { ...siteData?.contacts_title_1, [language.value]: values.contacts_title_1 },
        contacts_title_2: { ...siteData?.contacts_title_2, [language.value]: values.contacts_title_2 },
        contacts_text_1: { ...siteData?.contacts_text_1, [language.value]: values.contacts_text_1 },
        contacts_text_2: { ...siteData?.contacts_text_2, [language.value]: values.contacts_text_2 }
      };
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.main_image = uploadedDocument.id;
      } else if (imageRemoved) {
        data.main_image = "";
      }
      await updateWebsiteHome(data);
      setImage(null);
      setImageRemoved(false);
      await fetchData();
      enqueueSnackbar("Данные успешно сохранены.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при сохранении данных.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Box
      sx={{
        flex: 1,
        minWidth: 0,
        padding: "24px",
        backgroundColor: "var(--mui-palette-background-default)",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem"
      }}
    >
      <CardLayout>
        <FormikForm
          key={`${language.value}-${isLoaded ? "loaded" : "loading"}`}
          schema={schema}
          init={initialValues}
          handleSubmit={handleSave}
        >
          <Stack spacing={3}>
            <ContainerTitle title="Главный блок" base />
            <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              <Stack spacing={2} sx={{ flex: 1, minWidth: "260px" }}>
                <InputForm label="Главный текст" fullWidth name="main_text" />
                <TextAreaForm label="Описание" fullWidth name="main_description" />
                <PhoneNumbers name="phones" />

                <Statistics name="statistics" />
              </Stack>

              <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
                <InputForm label="Whatsapp" fullWidth placeholder="Ссылка" name="socials.whatsapp" />
                <InputForm label="Facebook" fullWidth placeholder="Ссылка" name="socials.facebook" />
                <InputForm label="Instagram" fullWidth placeholder="Ссылка" name="socials.instagram" />
                <InputForm label="Telegram" fullWidth placeholder="Ссылка" name="socials.telegram" />
              </Stack>

              <Stack spacing={2} sx={{ width: "280px" }}>
                <BaseText>Главная фотография</BaseText>
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "192px",
                    borderRadius: "8px",
                    background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ position: "absolute", bottom: "8px", right: "8px" }}
                  >
                    <IconButton
                      onClick={handlePickImage}
                      size="small"
                      sx={{
                        backgroundColor: "var(--mui-palette-background-paper)",
                        "&:hover": {
                          backgroundColor: "var(--mui-palette-background-paper)"
                        }
                      }}
                    >
                      <GalleryEdit width={18} height={18} />
                    </IconButton>
                    <IconButton
                      onClick={handleRemoveImage}
                      size="small"
                      sx={{
                        backgroundColor: "var(--mui-palette-background-paper)",
                        "&:hover": {
                          backgroundColor: "var(--mui-palette-background-paper)"
                        }
                      }}
                    >
                      <TrashIcon width={18} height={18} />
                    </IconButton>
                  </Stack>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                </Box>
              </Stack>
            </Box>

            <ContainerTitle title="Контакты" base />
            <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              <Stack spacing={2} sx={{ flex: 1, minWidth: "260px" }}>
                <InputForm label="Заголовок 1" fullWidth name="contacts_title_1" />
                <InputForm label="Телефон 1" fullWidth name="contacts_phone_1" />
                <TextAreaForm label="Текст 1" fullWidth name="contacts_text_1" />
              </Stack>

              <Stack spacing={2} sx={{ flex: 1, minWidth: "260px" }}>
                <InputForm label="Заголовок 2" fullWidth name="contacts_title_2" />
                <InputForm label="Телефон 2" fullWidth name="contacts_phone_2" />
                <TextAreaForm label="Текст 2" fullWidth name="contacts_text_2" />
              </Stack>
            </Box>

            <GallerySelect
              title="ГАЛЕРЕЯ"
              onPhotosChange={handlePhotosChange}
              onUploadPhotos={handleUploadPhotos}
              pendingPhotos={pendingPhotos}
              uploading={uploadingPhotos}
              galleryPhotos={galleryPhotos}
              onGalleryPhotoDelete={handleGalleryPhotoDelete}
              onPendingPhotoDelete={handlePendingPhotoDelete}
              maxPhotos={MAX_SITE_PHOTOS}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "1rem"
              }}
            >
              <GreenButton type="submit" label="Сохранить" loading={isSaving} disabled={isSaving} />
            </Box>
          </Stack>
        </FormikForm>
      </CardLayout>

      <NewsBlock />

      <ReviewsBlock />
    </Box>
  );
}
