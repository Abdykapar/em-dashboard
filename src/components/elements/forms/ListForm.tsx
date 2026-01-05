/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IconButton, List, ListItem, ListItemButton } from '@mui/material';
import React from 'react';
import BaseText from '../Texts';
import { deleteRole, RoleInterface } from '@/services/role.service';
import { useFormikContext } from 'formik';
import TrashIcon from '@/components/icons/TrashIcon';
import ConfirmModal from '../ConfirmModal';

export default function ListForm({
  listItems,
  name,
  fetchRoles
}: {
  listItems: RoleInterface[];
  name: string;
  fetchRoles: () => Promise<void>;
}) {
  const { values, setFieldValue } = useFormikContext<Record<string, any>>();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [currentItem, setCurrentItem] = React.useState<RoleInterface | null>(null);

  function onDelete() {
    console.log('deleting', currentItem);
    if (currentItem?.id) {
      deleteRole(currentItem?.id).then(() => {
        fetchRoles();
        setConfirmOpen(false);
      });
    }
  }

  return (
    <>
      <List
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}
      >
        {listItems.map((item, index) => (
          <ListItem
            key={index}
            component='div'
            disablePadding
            sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}
          >
            <ListItemButton
              onClick={() => setFieldValue && setFieldValue(name, item.id)}
              sx={{
                borderRadius: '8px',
                height: '40px',
                width: '100%',
                backgroundColor:
                  values?.[name] === item.id ? 'var(--mui-palette-background-default)' : 'inherit',
                color: values?.[name] === item.id ? 'var(--mui-palette-primary-main)' : 'inherit'
              }}
            >
              <BaseText>{item.name}</BaseText>
            </ListItemButton>
            <IconButton
              onClick={() => {
                setCurrentItem(item);
                setConfirmOpen(true);
              }}
            >
              <TrashIcon />
            </IconButton>
          </ListItem>
        ))}
      </List>
      <ConfirmModal
        open={confirmOpen}
        handleClose={() => setConfirmOpen(false)}
        handleConfirm={onDelete}
        question='Вы уверены?'
        description='Вы действительно хотите удалить эту роль?'
      />
    </>
  );
}
