"use client";

import React, { useRef, useState } from "react";
import { Box, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import GalleryEdit from "@/components/icons/GalleryEdit";

const GALLERY_SLOTS = 5;

interface StatItem {
  number: string;
  text: string;
}

export default function AboutUsContent() {
  const [photos, setPhotos] = useState<(File | null)[]>(Array(GALLERY_SLOTS).fill(null));
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [mainText, setMainText] = useState("");
  const [description, setDescription] = useState("");

  const [stats, setStats] = useState<StatItem[]>([
    { number: "", text: "" },
    { number: "", text: "" },
    { number: "", text: "" },
    { number: "", text: "" },
  ]);

  const handlePhotoChange = (index: number, file: File) => {
    setPhotos((prev) => prev.map((photo, i) => (i === index ? file : photo)));
  };

  const handleStatChange = (index: number, field: keyof StatItem, value: string) => {
    setStats((prev) => prev.map((stat, i) => (i === index ? { ...stat, [field]: value } : stat)));
  };

  return (
    <Stack spacing={3}>
      <CardLayout>
        <Stack spacing={3}>
          <Stack spacing={2}>
            <ContainerTitle title="Галерея" base />
            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
              {photos.map((photo, index) => (
                <Box key={index}>
                  <BaseInputForm
                    label="Фото"
                    fullWidth
                    value={photo?.name ?? ""}
                    SuffixIcon={GalleryEdit}
                    handleSuffixClick={() => fileInputRefs.current[index]?.click()}
                    inputProps={{ readOnly: true }}
                  />
                  <input
                    ref={(el) => {
                      fileInputRefs.current[index] = el;
                    }}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handlePhotoChange(index, file);
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Stack>

          <Stack spacing={2}>
            <ContainerTitle title="Текст" base />
            <Box sx={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              <Box sx={{ flex: 1, minWidth: "220px" }}>
                <BaseInputForm
                  label="Главный текст"
                  fullWidth
                  value={mainText}
                  handleChange={(e) => setMainText(e.target.value)}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "220px" }}>
                <BaseInputForm
                  label="Описание"
                  fullWidth
                  value={description}
                  handleChange={(e) => setDescription(e.target.value)}
                />
              </Box>
            </Box>
          </Stack>
        </Stack>
      </CardLayout>

      <CardLayout>
        <Stack spacing={2}>
          <ContainerTitle title="Статистика" base />
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }}>
            {stats.map((stat, index) => (
              <Stack spacing={2} key={index}>
                <BaseInputForm
                  label="Номер"
                  fullWidth
                  value={stat.number}
                  handleChange={(e) => handleStatChange(index, "number", e.target.value)}
                />
                <BaseInputForm
                  label="Текст"
                  fullWidth
                  value={stat.text}
                  handleChange={(e) => handleStatChange(index, "text", e.target.value)}
                />
              </Stack>
            ))}
          </Box>
        </Stack>
      </CardLayout>
    </Stack>
  );
}
