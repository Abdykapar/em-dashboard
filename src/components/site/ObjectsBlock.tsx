"use client";

import React, { useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import { BlackButton, RedButton } from "@/components/elements/buttons/Buttons";

interface ObjectItem {
  id: number;
  name: string;
  buttonLink: string;
  handover: string;
  status: string;
  city: string;
  apartmentsLeft: string;
  image: File | null;
  thumbnails: (File | null)[];
  activeThumbnail: number;
}

let nextObjectId = 1;

const createEmptyObject = (): ObjectItem => ({
  id: nextObjectId++,
  name: "",
  buttonLink: "",
  handover: "",
  status: "",
  city: "",
  apartmentsLeft: "",
  image: null,
  thumbnails: [null, null, null, null],
  activeThumbnail: 0,
});

function ObjectCard({
  item,
  onChange,
  onImageChange,
  onThumbnailChange,
  onThumbnailSelect,
  handleRemoveObject,
}: {
  item: ObjectItem;
  onChange: (field: keyof ObjectItem, value: string) => void;
  onImageChange: (file: File | null) => void;
  onThumbnailChange: (index: number, file: File) => void;
  onThumbnailSelect: (index: number) => void;
  handleRemoveObject: () => void;
}) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const thumbnailInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const imageUrl = item.image ? URL.createObjectURL(item.image) : null;

  return (
    <Box
      sx={{
        display: "flex",
        gap: "1.5rem",
        padding: "1rem",
        borderRadius: "8px",
        flexWrap: "wrap",
      }}
    >
      <Stack spacing={1} sx={{ width: "240px" }}>
        <Box
          onClick={() => imageInputRef.current?.click()}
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
            ref={imageInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImageChange(file);
            }}
          />
        </Box>

        <Box sx={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {item.thumbnails.map((thumb, index) => {
            const thumbUrl = thumb ? URL.createObjectURL(thumb) : null;
            return (
              <Box
                key={index}
                onClick={() => {
                  onThumbnailSelect(index);
                  thumbnailInputRefs.current[index]?.click();
                }}
                sx={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "6px",
                  background: thumbUrl ? `url(${thumbUrl})` : "#AEADAD",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  cursor: "pointer",
                  border:
                    item.activeThumbnail === index
                      ? "2px solid var(--mui-palette-info-main)"
                      : "2px solid transparent",
                }}
              >
                <input
                  ref={(el) => {
                    thumbnailInputRefs.current[index] = el;
                  }}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onThumbnailChange(index, file);
                  }}
                />
              </Box>
            );
          })}
          <IconButton
            size="small"
            onClick={() => imageInputRef.current?.click()}
            sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
          >
            <GalleryEdit width={18} height={18} />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onImageChange(null)}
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
          <BaseInputForm
            label="Наименование объекта"
            fullWidth
            placeholder="Напишите"
            value={item.name}
            handleChange={(e) => onChange("name", e.target.value)}
          />
          <BaseInputForm
            label="Здача"
            fullWidth
            placeholder="Напишите"
            value={item.handover}
            handleChange={(e) => onChange("handover", e.target.value)}
          />
          <BaseInputForm
            label="Город"
            fullWidth
            placeholder="Напишите"
            value={item.city}
            handleChange={(e) => onChange("city", e.target.value)}
          />
        </Stack>
        <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
          <BaseInputForm
            label="Кнопка"
            fullWidth
            placeholder="Ссылка"
            value={item.buttonLink}
            handleChange={(e) => onChange("buttonLink", e.target.value)}
          />
          <BaseInputForm
            label="Статус"
            fullWidth
            placeholder="Напишите"
            value={item.status}
            handleChange={(e) => onChange("status", e.target.value)}
          />
          <BaseInputForm
            label="Осталось квартир"
            fullWidth
            value={item.apartmentsLeft}
            handleChange={(e) => onChange("apartmentsLeft", e.target.value)}
          />
        </Stack>
      </Box>
      <Box>
        <RedButton label="Удалить" onClick={handleRemoveObject} />
      </Box>
    </Box>
  );
}

export default function ObjectsBlock() {
  const [objects, setObjects] = useState<ObjectItem[]>([
    createEmptyObject(),
    createEmptyObject(),
  ]);

  const updateObject = (id: number, field: keyof ObjectItem, value: string) => {
    setObjects((prev) =>
      prev.map((obj) => (obj.id === id ? { ...obj, [field]: value } : obj)),
    );
  };

  const updateObjectImage = (id: number, file: File | null) => {
    setObjects((prev) =>
      prev.map((obj) => (obj.id === id ? { ...obj, image: file } : obj)),
    );
  };

  const updateThumbnail = (id: number, index: number, file: File) => {
    setObjects((prev) =>
      prev.map((obj) =>
        obj.id === id
          ? {
              ...obj,
              thumbnails: obj.thumbnails.map((thumb, i) =>
                i === index ? file : thumb,
              ),
            }
          : obj,
      ),
    );
  };

  const selectThumbnail = (id: number, index: number) => {
    setObjects((prev) =>
      prev.map((obj) =>
        obj.id === id ? { ...obj, activeThumbnail: index } : obj,
      ),
    );
  };

  const handleAddObject = () =>
    setObjects((prev) => [...prev, createEmptyObject()]);

  const handleRemoveObject = (index: number) =>
    setObjects((prev) => prev.filter((_, i) => i !== index));

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Объекты блок" base />

        <Stack spacing={2}>
          {objects.map((item, index) => (
            <ObjectCard
              key={item.id}
              item={item}
              onChange={(field, value) => updateObject(item.id, field, value)}
              onImageChange={(file) => updateObjectImage(item.id, file)}
              onThumbnailChange={(index, file) =>
                updateThumbnail(item.id, index, file)
              }
              onThumbnailSelect={(index) => selectThumbnail(item.id, index)}
              handleRemoveObject={() => handleRemoveObject(index)}
            />
          ))}
        </Stack>

        <Box sx={{ display: "flex", justifyContent: "center", gap: "1rem" }}>
          <BlackButton
            label="Добавить новый объект"
            onClick={handleAddObject}
          />
        </Box>
      </Stack>
    </CardLayout>
  );
}
