/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import React, { useCallback } from "react";
import SignatureListCard from "./SignatureListCard";
import SimplePDFViewer from "@/components/elements/pdf/SimplePDFViewer";
import { useMetaDataQuery } from "@/hooks/service/useMetaDataQuery";
import { getDocument } from "@/services/document.service";
import { useAppSelector } from "@/store/hooks";
import { isOwner } from "@/store/slices/userSlice";
import { useDocumentsList } from "@/hooks/service/useDocumentsList";

export default function SignatureContent() {
  const { data } = useMetaDataQuery();
  const {
    data: documentsData,
    fetch,
    count,
  } = useDocumentsList({ sign_status: "pending" }, true);
  const [selectedDocument, setSelectedDocument] = React.useState<any>(null);
  const [selectedTab, setSelectedTab] = React.useState("pending");
  const isCEO = useAppSelector(isOwner);

  const handleSelectDocument = async (document: { id: string }) => {
    try {
      const detailedDocument = await getDocument(document.id);
      setSelectedDocument(detailedDocument);
    } catch (error) {
      console.error("Failed to fetch document details:", error);
      setSelectedDocument(null);
    }
  };

  const fetchDocuments = useCallback(() => {
    fetch({ sign_status: selectedTab });
  }, [fetch, selectedTab]);

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "1rem" }}>
      <SignatureListCard
        data={documentsData}
        isCEO={isCEO}
        selectedDocument={selectedDocument}
        setSelectedDocument={setSelectedDocument}
        onSelectDocument={handleSelectDocument}
        fetchDocuments={fetch}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        count={count}
      />

      <SimplePDFViewer
        selectedDocument={selectedDocument}
        isOwner={isCEO}
        stamp={data?.stamp?.id}
        signature={data?.signature?.id}
        fetchDocuments={fetchDocuments}
      />
    </Box>
  );
}
