"use client";

import FormikForm from "@/components/elements/forms/FormikForm";
import InputForm from "@/components/elements/forms/InputForm";
import BaseText, { BaseText2 } from "@/components/elements/Texts";
import DocumentText from "@/components/icons/DocumentText";
import SearchIcon from "@/components/icons/SearchIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { formatDate } from "@/utils/helpers";
import { Box, Button, Stack } from "@mui/material";
import React from "react";

function SignatureListItem({
  active,
  item,
  handleClick,
}: {
  active?: boolean;
  item: any;
  handleClick: () => void;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        gap: "1rem",
        alignItems: "center",
        padding: "8px",
        borderRadius: "8px",
        ...(active
          ? { backgroundColor: "grey.200", color: "info.main" }
          : { cursor: "pointer" }),
      }}
      onClick={handleClick}
    >
      <DocumentText />

      <Stack spacing={1}>
        <Box
          sx={{
            maxWidth: "220px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          title={item.original_file_name}
        >
          <BaseText>{item.original_file_name}</BaseText>
        </Box>
        <BaseText2>{formatDate(item.created)}</BaseText2>
      </Stack>
    </Box>
  );
}

export default function SignatureListCard({
  data: documentsData,
  isCEO,
  selectedDocument,
  setSelectedDocument,
  onSelectDocument,
  fetchDocuments,
  selectedTab,
  setSelectedTab,
  count,
}: {
  data?: any[];
  isCEO: boolean;
  selectedDocument: any;
  setSelectedDocument: (doc: any) => void;
  onSelectDocument: (doc: any) => void | Promise<void>;
  fetchDocuments: (filters: { sign_status: string }) => void;
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  count: number;
}) {
  const handleTab = (tab: string) => {
    setSelectedTab(tab);
    setSelectedDocument(null);
    fetchDocuments({ sign_status: tab });
  };
  return (
    <Box sx={{ position: "relative", pb: "1rem", height: "max-content" }}>
      <CardLayout>
        <Stack spacing={3}>
          <Stack spacing={2}>
            <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
              <InputForm
                fullWidth
                placeholder="Поиск документа"
                Icon={SearchIcon}
              />
            </FormikForm>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              <Button
                className={
                  selectedTab === "pending" ? "primary-btn" : "text-btn"
                }
                variant={selectedTab === "pending" ? "contained" : "text"}
                onClick={() => handleTab("pending")}
              >
                Новые
              </Button>
              <Button
                className={
                  selectedTab === "signed" ? "primary-btn" : "text-btn"
                }
                variant={selectedTab === "signed" ? "contained" : "text"}
                onClick={() => handleTab("signed")}
              >
                Подписанные
              </Button>
            </Box>
          </Stack>

          <Stack
            spacing={1}
            sx={{ height: "calc(100vh - 300px)", overflow: "auto" }}
          >
            {documentsData?.map((doc) => (
              <SignatureListItem
                key={doc.id}
                active={doc.id === selectedDocument?.id}
                item={doc}
                handleClick={() => onSelectDocument(doc)}
              />
            ))}
          </Stack>
        </Stack>
      </CardLayout>
      <Box
        className="board-summary"
        sx={{ position: "absolute", left: "0", right: "0", bottom: "0" }}
      >
        <BaseText2>{count} документов</BaseText2>
      </Box>
    </Box>
  );
}
