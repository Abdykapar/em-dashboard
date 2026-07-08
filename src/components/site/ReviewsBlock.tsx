"use client";

import React, { useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BaseInputForm from "@/components/elements/forms/BaseInputForm";
import BaseTextAreaForm from "@/components/elements/forms/BaseTextAreaForm";
import ArrowLeft2Icon from "@/components/icons/ArrowLeft2Icon";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import {
  BlackButton,
  GreenButton,
  RedButton,
} from "@/components/elements/buttons/Buttons";

interface ReviewItem {
  id: number;
  name: string;
  text: string;
  saved: boolean;
}

let nextReviewId = 1;

const createEmptyReview = (): ReviewItem => ({
  id: nextReviewId++,
  name: "",
  text: "",
  saved: false,
});

function ReviewCard({
  item,
  onChange,
  onSave,
  onRemove,
}: {
  item: ReviewItem;
  onChange: (field: "name" | "text", value: string) => void;
  onSave: () => void;
  onRemove: () => void;
}) {
  return (
    <Stack
      spacing={2}
      sx={{
        width: "280px",
        flexShrink: 0,
        padding: "1rem",
        borderRadius: "8px",
        backgroundColor: "var(--mui-palette-background-paper)",
        border: "1px solid transparent",
        "&:focus-within": {
          borderColor: "var(--mui-palette-info-main)",
        },
      }}
    >
      <BaseInputForm
        label="Имя"
        fullWidth
        placeholder="Напишите"
        value={item.name}
        handleChange={(e) => onChange("name", e.target.value)}
      />
      <BaseTextAreaForm
        label="Имя"
        fullWidth
        placeholder="Напишите"
        value={item.text}
        onChange={(e) => onChange("text", e.target.value)}
      />
      <Box sx={{ display: "flex", gap: "0.5rem" }}>
        {item.saved ? (
          <GreenButton label="Сохранено" onClick={onSave} />
        ) : (
          <BlackButton label="Сохранить" onClick={onSave} />
        )}
        <RedButton label="Удалить" onClick={onRemove} />
      </Box>
    </Stack>
  );
}

export default function ReviewsBlock() {
  const [reviews, setReviews] = useState<ReviewItem[]>([
    createEmptyReview(),
    createEmptyReview(),
    createEmptyReview(),
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateReview = (id: number, field: "name" | "text", value: string) => {
    setReviews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleSaveReview = (id: number) => {
    setReviews((prev) =>
      prev.map((item) => (item.id === id ? { ...item, saved: true } : item)),
    );
  };

  const handleRemoveReview = (id: number) => {
    setReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddReview = () =>
    setReviews((prev) => [...prev, createEmptyReview()]);

  const scrollBy = (direction: 1 | -1) => {
    scrollRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title="Отзывы скролл" base />

        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: "1.5rem",
            width: "100%",
            minWidth: 0,
            overflowX: "auto",
            paddingBottom: "0.5rem",
          }}
        >
          {reviews.map((item) => (
            <ReviewCard
              key={item.id}
              item={item}
              onChange={(field, value) => updateReview(item.id, field, value)}
              onSave={() => handleSaveReview(item.id)}
              onRemove={() => handleRemoveReview(item.id)}
            />
          ))}
        </Box>

        <Box
          sx={{ position: "relative", display: "flex", alignItems: "center" }}
        >
          <BlackButton label="Добавить новый" onClick={handleAddReview} />

          <Box
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "0.5rem",
            }}
          >
            <IconButton
              onClick={() => scrollBy(-1)}
              sx={{ border: "1px solid var(--mui-palette-grey-100)" }}
            >
              <ArrowLeft2Icon />
            </IconButton>
            <IconButton
              onClick={() => scrollBy(1)}
              sx={{ border: "1px solid var(--mui-palette-grey-100)" }}
            >
              <ArrowRight2Icon />
            </IconButton>
          </Box>
        </Box>
      </Stack>
    </CardLayout>
  );
}
