/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import InputForm from "@/components/elements/forms/InputForm";
import TextAreaForm from "@/components/elements/forms/TextAreaForm";
import FormikForm from "@/components/elements/forms/FormikForm";
import ConfirmModal from "@/components/elements/ConfirmModal";
import ArrowLeft2Icon from "@/components/icons/ArrowLeft2Icon";
import ArrowRight2Icon from "@/components/icons/ArrowRight2Icon";
import { GreenButton, RedButton } from "@/components/elements/buttons/Buttons";
import {
  createWebsiteReviews,
  updateWebsiteReviews,
  deleteWebsiteReviews,
  websiteReviewsList,
} from "@/services/website-reviews.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import { enqueueSnackbar } from "notistack";

const emptyReviewValues = {
  name: "",
  text: "",
};

const cardSx = {
  width: "280px",
  flexShrink: 0,
  padding: "1rem",
  borderRadius: "8px",
  backgroundColor: "var(--mui-palette-background-paper)",
  border: "1px solid transparent",
  "&:focus-within": {
    borderColor: "var(--mui-palette-info-main)",
  },
};

function ReviewFormFields() {
  return (
    <>
      <InputForm label="Имя" fullWidth placeholder="Напишите" name="name" />
      <TextAreaForm label="Текст" fullWidth placeholder="Напишите" name="text" />
    </>
  );
}

function buildPayload(values: Record<string, any>, language: string, review?: Record<string, any>) {
  return {
    name: values.name,
    text: { ...review?.text, [language]: values.text },
  } as Record<string, unknown>;
}

function CreateReviewCard({ onCreated }: { onCreated: () => void }) {
  const { language } = useSiteAdminContext();
  const [creating, setCreating] = useState(false);

  const handleCreate = async (values: Record<string, any>, { resetForm }: any) => {
    try {
      setCreating(true);
      const data = buildPayload(values, language.value);
      await createWebsiteReviews(data);
      enqueueSnackbar("Отзыв успешно создан.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      resetForm();
      onCreated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при создании отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
    } finally {
      setCreating(false);
    }
  };

  return (
    <Stack spacing={2} sx={cardSx}>
      <FormikForm init={emptyReviewValues} handleSubmit={handleCreate}>
        <Stack spacing={2}>
          <ReviewFormFields />
          <GreenButton type="submit" label="Создать" loading={creating} disabled={creating} />
        </Stack>
      </FormikForm>
    </Stack>
  );
}

function ReviewCard({
  review,
  onUpdated,
  onDeleted,
}: {
  review: any;
  onUpdated: () => void;
  onDeleted: () => void;
}) {
  const { language } = useSiteAdminContext();
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const initialValues = useMemo(
    () => ({
      name: review.name || "",
      text: review.text?.[language.value] || "",
    }),
    [review, language.value],
  );

  const handleUpdate = async (values: Record<string, any>) => {
    try {
      setUpdating(true);
      const data = buildPayload(values, language.value, review);
      await updateWebsiteReviews(data, review.id);
      enqueueSnackbar("Отзыв успешно обновлён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      onUpdated();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при обновлении отзыва.", {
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
      await deleteWebsiteReviews(review.id);
      enqueueSnackbar("Отзыв успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" },
      });
      setDeleting(false);
    }
  };

  return (
    <Stack spacing={2} sx={cardSx}>
      <FormikForm
        key={`${review.id}-${language.value}`}
        init={initialValues}
        handleSubmit={handleUpdate}
      >
        <Stack spacing={2}>
          <ReviewFormFields />
          <Box sx={{ display: "flex", gap: "0.5rem" }}>
            <GreenButton
              type="submit"
              label="Сохранить"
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
        </Stack>
      </FormikForm>

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={handleDelete}
        isDeleting={deleting}
        question="Вы уверены?"
        description="Вы действительно хотите удалить этот отзыв?"
      />
    </Stack>
  );
}

export default function ReviewsBlock() {
  const [reviewsData, setReviewsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchReviews = async () => {
    try {
      const response = await websiteReviewsList();
      setReviewsData(response.results || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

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
          <CreateReviewCard onCreated={fetchReviews} />

          {isLoaded &&
            reviewsData.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onUpdated={fetchReviews}
                onDeleted={fetchReviews}
              />
            ))}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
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
      </Stack>
    </CardLayout>
  );
}
