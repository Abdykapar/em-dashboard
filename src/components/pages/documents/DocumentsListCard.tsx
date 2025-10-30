'use client';

import FormikForm from '@/components/elements/forms/FormikForm';
import InputForm from '@/components/elements/forms/InputForm';
import DocumentText from '@/components/icons/DocumentText';
import SearchIcon from '@/components/icons/SearchIcon';
import TwotoneFrame from '@/components/icons/TwotoneFrame';
import CardLayout from '@/components/layouts/CardLayout';
import { Box, IconButton, Stack } from '@mui/material';
import React, { ReactNode } from 'react';

export default function DocumentsListCard({
  Actions,
  searchable
}: {
  searchable?: boolean;
  Actions: ReactNode;
}) {
  return (
    <CardLayout>
      <Stack spacing={2}>
        {searchable && (
          <FormikForm init={{}} schema={{}} handleSubmit={() => {}}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <InputForm fullWidth Icon={SearchIcon} placeholder='Название документа' />

              <IconButton>
                <TwotoneFrame />
              </IconButton>
            </Box>
          </FormikForm>
        )}

        <table className='documents-list-table'>
          <tbody>
            <tr>
              <td>
                <Box
                  sx={{
                    gap: '1rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <DocumentText />
                  Название документа
                </Box>
              </td>
              <td>Lorem Ipsum has been the industry...</td>
              <td>02.24.2024</td>
              <td>{Actions}</td>
            </tr>
            <tr>
              <td>
                <Box
                  sx={{
                    gap: '1rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <DocumentText />
                  Название документа
                </Box>
              </td>
              <td>Lorem Ipsum has been the industry...</td>
              <td>02.24.2024</td>
              <td>{Actions}</td>
            </tr>
            <tr>
              <td>
                <Box
                  sx={{
                    gap: '1rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <DocumentText />
                  Название документа
                </Box>
              </td>
              <td>Lorem Ipsum has been the industry...</td>
              <td>02.24.2024</td>
              <td>{Actions}</td>
            </tr>
          </tbody>
        </table>
      </Stack>
    </CardLayout>
  );
}
