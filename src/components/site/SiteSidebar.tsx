"use client";

import React from "react";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BaseText from "@/components/elements/Texts";
import BaseSelectForm from "@/components/elements/forms/BaseSelectForm";
import {
  SITE_LANGUAGES,
  useSiteAdminContext,
} from "@/utils/context/SiteAdminContext";

export const SECTIONS = [
  { key: "main", label: "Главная", href: "/site-admin" },
  { key: "about", label: "О нас", href: "/site-admin/about" },
  { key: "objects", label: "Объекты", href: "/site-admin/objects" },
  { key: "news", label: "Новости", href: "/site-admin/news" },
  { key: "reviews", label: "Отзывы", href: "/site-admin/reviews" },
  { key: "vacancies", label: "Вакансии", href: "/site-admin/vacancies" },
  { key: "resumes", label: "Резюме", href: "/site-admin/resumes" }
];

function DragHandleIcon() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="5" cy="3" r="1.2" fill="var(--mui-palette-grey-100)" />
      <circle cx="11" cy="3" r="1.2" fill="var(--mui-palette-grey-100)" />
      <circle cx="5" cy="8" r="1.2" fill="var(--mui-palette-grey-100)" />
      <circle cx="11" cy="8" r="1.2" fill="var(--mui-palette-grey-100)" />
      <circle cx="5" cy="13" r="1.2" fill="var(--mui-palette-grey-100)" />
      <circle cx="11" cy="13" r="1.2" fill="var(--mui-palette-grey-100)" />
    </svg>
  );
}

export default function SiteSidebar() {
  const pathname = usePathname();
  const { language, setLanguage } = useSiteAdminContext();

  return (
    <div className="site-sidebar">
      <Box className="site-sidebar__lang">
        <BaseSelectForm
          fullWidth
          options={SITE_LANGUAGES}
          value={language}
          handleChange={(option) => setLanguage(option)}
        />
      </Box>

      <Stack className="site-sidebar__menu">
        {SECTIONS.map((section) => {
          const active = section.href
            ? pathname === section.href ||
              (section.href !== "/site-admin" && pathname.startsWith(`${section.href}/`))
            : false;
          const item = (
            <Box
              className={`site-sidebar__menu-item ${active ? "active" : ""}`}
            >
              <BaseText>{section.label}</BaseText>
              <DragHandleIcon />
            </Box>
          );

          return section.href ? (
            <Link
              key={section.key}
              href={section.href}
              className="site-sidebar__menu-link"
            >
              {item}
            </Link>
          ) : (
            <React.Fragment key={section.key}>{item}</React.Fragment>
          );
        })}
      </Stack>
    </div>
  );
}
