"use client";

import React, { useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import GalleryEdit from "@/components/icons/GalleryEdit";
import TrashIcon from "@/components/icons/TrashIcon";
import { BlackButton, RedButton } from "@/components/elements/buttons/Buttons";

interface NewsItem {
  id: number;
  title: string;
  source: string;
  link: string;
  description: string;
  image: File | null;
}

let nextNewsId = 1;

const createEmptyNewsItem = (): NewsItem => ({
  id: nextNewsId++,
  title: "",
  source: "",
  link: "",
  description: "",
  image: null,
});

function NewsCard({
  item,
  onChange,
  onImageChange,
  onRemove,
}: {
  item: NewsItem;
  onChange: (field: keyof NewsItem, value: string) => void;
  onImageChange: (file: File | null) => void;
  onRemove: () => void;
}) {
  const imageInputRef = useRef<HTMLInputElement>(null);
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

        <Box sx={{ display: "flex", gap: "0.5rem" }}>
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

      <Stack spacing={2} sx={{ flex: 1, minWidth: "220px" }}>
        <BaseInputForm
          label="Наименование объекта"
          fullWidth
          placeholder="Напишите"
          value={item.title}
          handleChange={(e) => onChange("title", e.target.value)}
        />
        <BaseInputForm
          label="Источник"
          fullWidth
          placeholder="Напишите"
          value={item.source}
          handleChange={(e) => onChange("source", e.target.value)}
        />
        <BaseInputForm
          label="Ссылка"
          fullWidth
          placeholder="Напишите"
          value={item.link}
          handleChange={(e) => onChange("link", e.target.value)}
        />
      </Stack>

      <Box sx={{ flex: 1, minWidth: "220px" }}>
        <BaseTextAreaForm
          label="Описание"
          fullWidth
          value={item.description}
          onChange={(e) => onChange("description", e.target.value)}
        />
      </Box>

      <Box>
        <RedButton label="Удалить" onClick={onRemove} />
      </Box>
    </Box>
  );
}

export default function NewsBlock() {
  const [sectionTitle, setSectionTitle] = useState("");
  const [sectionDescription, setSectionDescription] = useState("");
  const [news, setNews] = useState<NewsItem[]>([
    createEmptyNewsItem(),
    createEmptyNewsItem(),
  ]);

  const updateNews = (id: number, field: keyof NewsItem, value: string) => {
    setNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const updateNewsImage = (id: number, file: File | null) => {
    setNews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, image: file } : item)),
    );
  };

  const handleAddNews = () =>
    setNews((prev) => [...prev, createEmptyNewsItem()]);

  const handleRemoveNews = (id: number) =>
    setNews((prev) => prev.filter((item) => item.id !== id));

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Новостной блок" base />

        <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <Box sx={{ flex: 1, minWidth: "220px" }}>
            <BaseInputForm
              label="Название"
              fullWidth
              placeholder="Новости"
              value={sectionTitle}
              handleChange={(e) => setSectionTitle(e.target.value)}
            />
          </Box>
          <Box sx={{ flex: 1, minWidth: "220px" }}>
            <BaseInputForm
              label="Описание"
              fullWidth
              placeholder="Напишите"
              value={sectionDescription}
              handleChange={(e) => setSectionDescription(e.target.value)}
            />
          </Box>
        </Box>

        <Stack spacing={2}>
          {news.map((item) => (
            <NewsCard
              key={item.id}
              item={item}
              onChange={(field, value) => updateNews(item.id, field, value)}
              onImageChange={(file) => updateNewsImage(item.id, file)}
              onRemove={() => handleRemoveNews(item.id)}
            />
          ))}
        </Stack>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <BlackButton label="Добавить новый объект" onClick={handleAddNews} />
        </Box>
      </Stack>
    </CardLayout>
  );
}
