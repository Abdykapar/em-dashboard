'use client';

import { getCurrentUser } from '@/services/auth.service';
import { getRoleModules } from '@/services/role.service';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUserModules, setUserRole } from '@/store/slices/userSlice';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { useLocalStorage } from 'usehooks-ts';
import { OWNER_LINKS, PERMISSIONS_LINKS } from './contstants';

export default function Auth({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [auth] = useLocalStorage('auth', { token: '', refresh: '' });
  const navigate = useRouter();
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.user.currentUser);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchData = useCallback(async () => {
    let currentUser = user;
    if (!user) {
      currentUser = await getCurrentUser();
    }

    if (currentUser?.is_owner) {
      if (OWNER_LINKS.some((link) => pathname.startsWith(link)) === false) {
        navigate.push(OWNER_LINKS[0]);
      }
      return;
    }

    const role = await getRoleModules(currentUser?.role?.id ?? '');

    dispatch(setUserRole(role));
    dispatch(setUserModules(role.modules));

    const firstModule = role.modules[0];

    if (
      firstModule &&
      PERMISSIONS_LINKS[firstModule.code_name] &&
      !pathname.startsWith(PERMISSIONS_LINKS[firstModule.code_name])
    ) {
      navigate.push(PERMISSIONS_LINKS[firstModule.code_name]);
    }
  }, [dispatch, navigate, pathname, user]);

  useEffect(() => {
    if (mounted) {
      if (!auth.token) {
        navigate.push('/login');
      } else if (auth.token) {
        fetchData();
      }
    }
  }, [auth.token, navigate, mounted, fetchData]);

  if (!mounted || !auth.token) {
    return null;
  }

  return <>{children}</>;
}
