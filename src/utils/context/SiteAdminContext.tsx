"use client";

import React, { createContext, useContext, useState } from "react";

export type SiteLanguageOption = { value: string; label: string };

export const SITE_LANGUAGES: SiteLanguageOption[] = [
  { value: "ky", label: "Кыргызча" },
  { value: "ru", label: "Русский" },
  { value: "en", label: "English" },
];

type SiteAdminContextType = {
  language: SiteLanguageOption;
  setLanguage: React.Dispatch<React.SetStateAction<SiteLanguageOption>>;
};

const SiteAdminContext = createContext<SiteAdminContextType | null>(null);

export default SiteAdminContext;

export const useSiteAdminContext = () => {
  const context = useContext(SiteAdminContext);
  if (!context) {
    throw new Error(
      "useSiteAdminContext must be used within a SiteAdminProvider",
    );
  }
  return context;
};

export function SiteAdminProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<SiteLanguageOption>(
    SITE_LANGUAGES[0],
  );

  return (
    <SiteAdminContext.Provider value={{ language, setLanguage }}>
      {children}
    </SiteAdminContext.Provider>
  );
}
