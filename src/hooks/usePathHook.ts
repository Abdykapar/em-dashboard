import { usePathname } from "next/navigation";
import { useCallback } from "react";

export default function usePathHook() {
  const pathname = usePathname();

  const isActive = useCallback(
    (href: string) => {
      return (
        pathname === href ||
        pathname === `/${href}` ||
        pathname.startsWith(`/${href}`)
      );
    },
    [pathname]
  );

  return { isActive };
}
