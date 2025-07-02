import DocumentText from "@/components/icons/DocumentText";
import TrashIcon from "@/components/icons/TrashIcon";
import CardLayout from "@/components/layouts/CardLayout";
import { Box } from "@mui/material";
import React from "react";

export default function DocumentsListCard() {
  return (
    <CardLayout>
      <table className='documents-list-table'>
        <tbody>
          <tr>
            <td>
              <Box
                sx={{
                  gap: "1rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <DocumentText />
                Название документа
              </Box>
            </td>
            <td>Lorem Ipsum has been the industry...</td>
            <td>02.24.2024</td>
            <td>
              <TrashIcon />
            </td>
          </tr>
          <tr>
            <td>
              <Box
                sx={{
                  gap: "1rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <DocumentText />
                Название документа
              </Box>
            </td>
            <td>Lorem Ipsum has been the industry...</td>
            <td>02.24.2024</td>
            <td>
              <TrashIcon />
            </td>
          </tr>
          <tr>
            <td>
              <Box
                sx={{
                  gap: "1rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <DocumentText />
                Название документа
              </Box>
            </td>
            <td>Lorem Ipsum has been the industry...</td>
            <td>02.24.2024</td>
            <td>
              <TrashIcon />
            </td>
          </tr>
        </tbody>
      </table>
    </CardLayout>
  );
}
