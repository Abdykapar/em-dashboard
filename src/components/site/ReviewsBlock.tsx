/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, IconButton, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ConfirmModal from "@/components/elements/ConfirmModal";
import BasePagination from "@/components/elements/BasePagination";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import PlusIcon from "@/components/icons/PlusIcon";
import { GreenButton } from "@/components/elements/buttons/Buttons";
import { deleteWebsiteReviews, websiteReviewsList } from "@/services/website-reviews.service";
import BaseText from "../elements/Texts";
import { getImageSrc } from "./ReviewForm";

const PAGE_SIZE = 8;

function ReviewCardPreview({ review, onDeleted }: { review: any; onDeleted: () => void }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const imageUrl = getImageSrc(review.avatar);
  const name = review.name || "Без имени";

  const handleEdit = () => {
    router.push(`/site-admin/reviews/${review.id}/edit`);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteReviews(review.id);
      enqueueSnackbar("Отзыв успешно удалён.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении отзыва.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <CardLayout handleClick={handleEdit}>
      <Stack spacing={1.5} alignItems="center">
        <Box sx={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              width: "96px",
              height: "96px",
              borderRadius: "50%",
              background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
          <Box sx={{ position: "absolute", top: 0, right: 0, display: "flex", gap: "0.5rem" }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
              sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setConfirmOpen(true);
              }}
              sx={{ backgroundColor: "var(--mui-palette-background-paper)" }}
            >
              <TrashIcon />
            </IconButton>
          </Box>
        </Box>
        <BaseText sxStyle={{ fontWeight: 600 }}>{name}</BaseText>
      </Stack>

      <Box onClick={(e) => e.stopPropagation()}>
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={handleDelete}
          isDeleting={deleting}
          question="Вы уверены?"
          description="Вы действительно хотите удалить этот отзыв?"
        />
      </Box>
    </CardLayout>
  );
}

export default function ReviewsBlock() {
  const router = useRouter();
  const [reviewsData, setReviewsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [page, setPage] = useState(1);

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

  const pageCount = Math.max(1, Math.ceil(reviewsData.length / PAGE_SIZE));

  const visibleReviews = useMemo(
    () => reviewsData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [reviewsData, page]
  );

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ContainerTitle title="Отзывы" base />
          <GreenButton
            label="Добавить"
            startIcon={<PlusIcon />}
            onClick={() => router.push("/site-admin/reviews/add")}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "1rem"
          }}
        >
          {isLoaded &&
            visibleReviews.map((review) => (
              <ReviewCardPreview key={review.id} review={review} onDeleted={fetchReviews} />
            ))}
        </Box>

        {isLoaded && reviewsData.length === 0 && <BaseText>Отзывы не найдены</BaseText>}

        {pageCount > 1 && (
          <BasePagination count={pageCount} page={page} onChange={(_e, value) => setPage(value)} />
        )}
      </Stack>
    </CardLayout>
  );
}
