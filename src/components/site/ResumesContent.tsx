/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, IconButton } from "@mui/material";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import ConfirmModal from "@/components/elements/ConfirmModal";
import TrashIcon from "@/components/icons/TrashIcon";
import { GreenButton } from "@/components/elements/buttons/Buttons";
import DefaultTable, { DefaultTableColumnType } from "@/components/elements/table/DefaultTable";
import { websiteResumesList, deleteWebsiteResumes } from "@/services/website-resumes.service";
import { enqueueSnackbar } from "notistack";

const PAGE_SIZE = 10;

const columns: DefaultTableColumnType[] = [
  { title: "ФИО", key: "full_name" },
  { title: "Должность", key: "position" },
  { title: "Телефон", key: "phone" },
  { title: "Вакансия", key: "vacancy_position" },
  { title: "Комментарий", key: "comment" },
  { title: "Файл", key: "file" },
  { title: "", key: "actions" }
];

function ResumeActions({ resume, onDeleted }: { resume: any; onDeleted: () => void }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteWebsiteResumes(resume.id);
      enqueueSnackbar("Резюме успешно удалено.", {
        variant: "success",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setConfirmOpen(false);
      onDeleted();
    } catch (err) {
      console.log(err);
      enqueueSnackbar("Ошибка при удалении резюме.", {
        variant: "error",
        anchorOrigin: { vertical: "top", horizontal: "right" }
      });
      setDeleting(false);
    }
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <IconButton onClick={() => setConfirmOpen(true)}>
        <TrashIcon />
      </IconButton>

      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={handleDelete}
        isDeleting={deleting}
        question="Вы уверены?"
        description="Вы действительно хотите удалить это резюме?"
      />
    </Box>
  );
}

export default function ResumesContent() {
  const [resumesData, setResumesData] = useState<any[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const fetchResumes = async (pageNumber = page) => {
    try {
      setIsLoading(true);
      const response = await websiteResumesList({ page: pageNumber });
      setResumesData(response.results || []);
      setCount(response.count || 0);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handlePageChange = (_: unknown, value: number) => setPage(value);

  const rows = useMemo(
    () =>
      resumesData.map((resume) => ({
        id: resume.id,
        full_name: resume.full_name || "-",
        position: resume.position || "-",
        phone: resume.phone || "-",
        vacancy_position: resume.vacancy_position || "-",
        comment: resume.comment || "-",
        file: resume.file ? (
          <GreenButton
            component="a"
            href={resume.file.file}
            download={resume.file.original_file_name}
            target="_blank"
            rel="noreferrer"
            label="Скачать"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />
        ) : (
          "-"
        ),
        actions: <ResumeActions resume={resume} onDeleted={() => fetchResumes(page)} />
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resumesData, page]
  );

  return (
    <CardLayout>
      <ContainerTitle title="Резюме" base />

      <Box sx={{ marginTop: "1.5rem" }}>
        <DefaultTable
          columns={columns}
          rows={rows}
          isLoading={isLoading}
          paginationProps={{
            count: Math.ceil(count / PAGE_SIZE),
            page,
            onChange: handlePageChange
          }}
        />
      </Box>
    </CardLayout>
  );
}
