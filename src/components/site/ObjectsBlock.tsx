/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteBuilding,
  updateWebsiteBuilding,
  deleteWebsiteBuilding,
  websiteBuildingsList,
} from "@/services/website-building.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import useHandleFiles from "@/hooks/useHandleFiles";
import { enqueueSnackbar } from "notistack";

const emptyBuildingValues = {
  name: "",
  handover: "",
  status: "",
  city: "",
  locationLink: "",
  apartmentsLeft: "",
};

function getImageSrc(image: any): string | null {
  if (!image) return null;
  return typeof image === "string" ? image : image?.file || null;
}

function BuildingFormFields({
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
  return (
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
            cursor: "pointer",
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={onImageFileChange}
          />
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

      <Box
        sx={{
          flex: 1,
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
          minWidth: "260px",
        }}
      >
        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <InputForm label="Наименование объекта" fullWidth placeholder="Напишите" name="name" />
          <InputForm label="Здача" fullWidth placeholder="Напишите" name="handover" />
          <InputForm label="Город" fullWidth placeholder="Напишите" name="city" />
        </Stack>
        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <InputForm label="Кнопка" fullWidth placeholder="Ссылка" name="locationLink" />
          <InputForm label="Статус" fullWidth placeholder="Напишите" name="status" />
          <InputForm label="Осталось квартир" fullWidth name="apartmentsLeft" />
        </Stack>
      </Box>
    </Box>
  );
}

function buildPayload(values: Record<string, any>, language: string) {
  return {
    name: { [language]: values.name },
    handover: { [language]: values.handover },
    status: { [language]: values.status },
    city: { [language]: values.city },
    location_link: values.locationLink,
    apartments_left: Number(values.apartmentsLeft) || 0,
  } as Record<string, unknown>;
}

function CreateBuildingCard({ onCreated }: { onCreated: () => void }) {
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
        data.hero_image = uploadedDocument.id;
      }
      await createWebsiteBuilding(data);
      enqueueSnackbar("Объект успешно создан.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      resetForm();
      setImage(null);
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании объекта.", {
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
      <FormikForm init={emptyBuildingValues} handleSubmit={handleCreate}>
        <Stack spacing={2}>
          <BuildingFormFields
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

function BuildingCard({
  building,
  onUpdated,
  onDeleted,
}: {
  building: any;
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

  const existingImage = getImageSrc(building.hero_image);
  const imageUrl = image ? URL.createObjectURL(image) : imageRemoved ? null : existingImage;

  const initialValues = useMemo(
    () => ({
      name: building.name?.[language.value] || "",
      handover: building.handover?.[language.value] || "",
      status: building.status?.[language.value] || "",
      city: building.city?.[language.value] || "",
      locationLink: building.location_link || "",
      apartmentsLeft: building.apartments_left != null ? String(building.apartments_left) : "",
    }),
    [building, language.value],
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
      const data = buildPayload(values, language.value);
      if (image) {
        const uploadedDocument = await uploadFile(image);
        data.hero_image = uploadedDocument.id;
      } else if (imageRemoved) {
        data.hero_image = "";
      }
      await updateWebsiteBuilding(data, building.id);
      enqueueSnackbar("Объект успешно обновлён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении объекта.", {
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
      await deleteWebsiteBuilding(building.id);
      enqueueSnackbar("Объект успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении объекта.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ padding: "1rem", borderRadius: "8px" }}>
      <FormikForm
        key={`${building.id}-${language.value}`}
        init={initialValues}
        handleSubmit={handleUpdate}
      >
        <Stack spacing={2}>
          <BuildingFormFields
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
        description="Вы действительно хотите удалить этот объект?"
      />
    </Box>
  );
}

export default function ObjectsBlock() {
  const [buildingsData, setBuildingsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchBuildings = async () => {
    try {
      const response = await websiteBuildingsList();
      setBuildingsData(response.results || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchBuildings();
  }, []);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Объекты блок" base />

        <CreateBuildingCard onCreated={fetchBuildings} />

        <Stack spacing={2}>
          {isLoaded &&
            buildingsData.map((building) => (
              <BuildingCard
                key={building.id}
                building={building}
                onUpdated={fetchBuildings}
                onDeleted={fetchBuildings}
              />
            ))}
        </Stack>
      </Stack>
    </CardLayout>
  );
}
