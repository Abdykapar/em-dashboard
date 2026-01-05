/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useMemo } from 'react';
import CardLayout from '../layouts/CardLayout';
import { Box, IconButton, Stack } from '@mui/material';
import ContainerTitle from './ContainerTitle';
import UserEditIcon from '../icons/UserEditIcon';
import GalleryEdit from '../icons/GalleryEdit';
import TrashIcon from '../icons/TrashIcon';
import InputForm from './forms/InputForm';
import PrimaryButton from './buttons/Buttons';
import { useAppSelector } from '@/store/hooks';
import FormikForm from './forms/FormikForm';
import * as yup from 'yup';
import { updateMe } from '@/services/auth.service';
import { enqueueSnackbar } from 'notistack';

const schema = yup.object().shape({
  first_name: yup.string().required('Обязательное поле'),
  last_name: yup.string().required('Обязательное поле'),
  phone: yup.string().required('Обязательное поле'),
  email: yup.string().email('Неверный формат почты').required('Обязательное поле'),
  role: yup.string().required('Обязательное поле')
});

export default function ProfileForm() {
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [isLoading, setIsLoading] = React.useState(false);

  const initValues = useMemo(
    () => ({
      first_name: currentUser?.first_name || '',
      last_name: currentUser?.last_name || '',
      phone: currentUser?.phone || '',
      email: currentUser?.email || '',
      role: currentUser?.role?.name || ''
    }),
    [currentUser]
  );

  const handleSubmit = (data: any) => {
    setIsLoading(true);
    updateMe(data)
      .then(() => {
        enqueueSnackbar('Профиль успешно обновлен', {
          variant: 'success',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
      })
      .catch(() => {
        enqueueSnackbar('Ошибка при обновлении профиля', {
          variant: 'error',
          anchorOrigin: { vertical: 'top', horizontal: 'right' }
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  return (
    <CardLayout>
      <Stack spacing={2}>
        <ContainerTitle title='Профиль' Icon={<UserEditIcon />} />
        <Box sx={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
          <Box
            sx={{
              display: 'flex',
              width: '160px',
              height: '180px',
              borderRadius: '8px',
              backgroundColor: '#AEADAD'
            }}
          ></Box>

          <Stack spacing={1}>
            <IconButton>
              <GalleryEdit />
            </IconButton>
            <IconButton>
              <TrashIcon />
            </IconButton>
          </Stack>
        </Box>

        <FormikForm schema={schema} init={initValues} handleSubmit={handleSubmit}>
          <Stack spacing={2}>
            <InputForm label='Имя:' fullWidth name='first_name' />
            <InputForm label='Фамилия:' fullWidth name='last_name' />
            {/* <InputForm label='Должность:' fullWidth name='position' /> */}
            <InputForm label='Номер:' fullWidth name='phone' />
            <InputForm inputProps={{ disabled: true }} label='Почта:' fullWidth name='email' />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <PrimaryButton disabled={isLoading} type='submit' label='Сохранить' />
            </Box>
          </Stack>
        </FormikForm>
      </Stack>
    </CardLayout>
  );
}
