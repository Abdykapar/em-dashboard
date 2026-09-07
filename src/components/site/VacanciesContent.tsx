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
import { deleteWebsiteVacancies, websiteVacanciesList } from "@/services/website-vacancies.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";
import BaseText from "../elements/Texts";

const PAGE_SIZE = 8;

function VacancyCardPreview({ vacancy, onDeleted }: { vacancy: any; onDeleted: () => void }) {
  const router = useRouter();
  const { language } = useSiteAdminContext();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const position = vacancy.position?.[language.value] || vacancy.position?.ru || "Без названия";
  const requirements = vacancy.requirements?.[language.value] || vacancy.requirements?.ru || "";

  const handleEdit = () => {
    router.push(`/site-admin/vacancies/${vacancy.id}/edit`);
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteVacancies(vacancy.id);
      enqueueSnackbar("Вакансия успешно удалена.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении вакансии.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <CardLayout handleClick={handleEdit}>
      <Stack spacing={1}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
          <BaseText sxStyle={{ fontWeight: 600 }}>{position}</BaseText>
          <Box sx={{ display: "flex", gap: "0.25rem", flexShrink: 0 }}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleEdit();
              }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setConfirmOpen(true);
              }}
            >
              <TrashIcon />
            </IconButton>
          </Box>
        </Box>
        <BaseText
          sxStyle={{
            color: "var(--mui-palette-text-secondary)",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {requirements}
        </BaseText>
      </Stack>

      <Box onClick={(e) => e.stopPropagation()}>
        <ConfirmModal
          open={confirmOpen}
          handleClose={() => setConfirmOpen(false)}
          handleConfirm={handleDelete}
          isDeleting={deleting}
          question="Вы уверены?"
          description="Вы действительно хотите удалить эту вакансию?"
        />
      </Box>
    </CardLayout>
  );
}

export default function VacanciesContent() {
  const router = useRouter();
  const [vacanciesData, setVacanciesData] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [page, setPage] = useState(1);

  const fetchVacancies = async () => {
    try {
      const response = await websiteVacanciesList();
      setVacanciesData(response.results || []);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchVacancies();
  }, []);

  const pageCount = Math.max(1, Math.ceil(vacanciesData.length / PAGE_SIZE));

  const visibleVacancies = useMemo(
    () => vacanciesData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [vacanciesData, page]
  );

  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  return (
    <CardLayout>
      <Stack spacing={2}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <ContainerTitle title="Вакансии" base />
          <GreenButton
            label="Добавить"
            startIcon={<PlusIcon />}
            onClick={() => router.push("/site-admin/vacancies/add")}
          />
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "1rem"
          }}
        >
          {isLoaded &&
            visibleVacancies.map((vacancy) => (
              <VacancyCardPreview key={vacancy.id} vacancy={vacancy} onDeleted={fetchVacancies} />
            ))}
        </Box>

        {isLoaded && vacanciesData.length === 0 && <BaseText>Вакансии не найдены</BaseText>}

        {pageCount > 1 && (
          <BasePagination count={pageCount} page={page} onChange={(_e, value) => setPage(value)} />
        )}
      </Stack>
    </CardLayout>
  );
}
