'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocalStorage } from 'usehooks-ts';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [auth] = useLocalStorage<{ token: string } | null>('auth', null);

  useEffect(() => {
    if (!auth?.token) {
      // not logged in → redirect to login
      router.replace('/login');
    }
  }, [auth?.token, router]);

  return <>{children}</>;
}
