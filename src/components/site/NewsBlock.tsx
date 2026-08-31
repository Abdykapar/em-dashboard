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
import { deleteWebsiteNews, websiteNewsList } from "@/services/website-news.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import BaseText from "../elements/Texts";
import { getImageSrc } from "./NewsForm";

const PAGE_SIZE = 8;

function NewsCardPreview({ news, onDeleted }: { news: any; onDeleted: () => void }) {
  const router = useRouter();
  const { language } = useSiteAdminContext();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isUseful = news.source === "useful";
  const imageUrl = isUseful ? null : getImageSrc(news.cover);
  const title = news.title?.[language.value] || news.title?.ru || "Без названия";

  const handleEdit = () => {
    router.push(`/site-admin/news/${news.id}/edit`);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteNews(news.id);
      enqueueSnackbar("Новость успешно удалена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении новости.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <CardLayout handleClick={handleEdit}>
      <Stack spacing={1.5}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "160px",
            borderRadius: "8px",
            background: imageUrl ? `url(${imageUrl})` : "#AEADAD",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <Box sx={{ position: "absolute", top: "0.5rem", right: "0.5rem", display: "flex", gap: "0.5rem" }}>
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
        <BaseText sxStyle={{ fontWeight: 600 }}>{title}</BaseText>
      </Stack>

      <Box onClick={(e) => e.stopPropagation()}>
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={handleDelete}
          isDeleting={deleting}
          question="Вы уверены?"
          description="Вы действительно хотите удалить эту новость?"
        />
      </Box>
    </CardLayout>
  );
}

export default function NewsBlock() {
  const router = useRouter();
  const [newsData, setNewsData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [page, setPage] = useState(1);

  const fetchNews = async () => {
    try {
      const response = await websiteNewsList();
      setNewsData(response.results || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const pageCount = Math.max(1, Math.ceil(newsData.length / PAGE_SIZE));

  const visibleNews = useMemo(
    () => newsData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [newsData, page]
  );

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ContainerTitle title="Новости" base />
          <GreenButton
            label="Добавить"
            startIcon={<PlusIcon />}
            onClick={() => router.push("/site-admin/news/add")}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem"
          }}
        >
          {isLoaded &&
            visibleNews.map((news) => (
              <NewsCardPreview key={news.id} news={news} onDeleted={fetchNews} />
            ))}
        </Box>

        {isLoaded && newsData.length === 0 && <BaseText>Новости не найдены</BaseText>}

        {pageCount > 1 && (
          <BasePagination count={pageCount} page={page} onChange={(_e, value) => setPage(value)} />
        )}
      </Stack>
    </CardLayout>
  );
}
