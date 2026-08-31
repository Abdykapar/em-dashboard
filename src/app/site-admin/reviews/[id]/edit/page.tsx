/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import SiteHeader from "@/components/site/SiteHeader";
import SiteSidebar from "@/components/site/SiteSidebar";
import { ReviewEditForm } from "@/components/site/ReviewForm";
import CardLayout from "@/components/layouts/CardLayout";
import ContainerTitle from "@/components/elements/ContainerTitle";
import BackButton from "@/components/elements/buttons/BackButton";
import { Box, Stack } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { getWebsiteReviews } from "@/services/website-reviews.service";
import { useSiteAdminContext } from "@/utils/context/SiteAdminContext";

export default function EditReviewPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { language } = useSiteAdminContext();

  const [review, setReview] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const fetchReview = useCallback(async () => {
    try {
      const response = await getWebsiteReviews(params.id);
      setReview(response);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoaded(true);
    }
  }, [params.id]);

  useEffect(() => {
    fetchReview();
  }, [fetchReview]);

  return (
    <div className="site-admin-page">
      <SiteHeader />

      <Box sx={{ display: "flex", minHeight: "calc(100vh - 88px)" }}>
        <SiteSidebar />
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            padding: "24px",
            backgroundColor: "var(--mui-palette-background-default)",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          <CardLayout>
            <Stack spacing={2}>
              <Stack sx={{ flexDirection: "row", alignItems: "center", gap: "1rem" }}>
                <BackButton link="/site-admin/reviews" />
                <ContainerTitle title="Редактировать отзыв" base />
              </Stack>

              {isLoaded && review && (
                <ReviewEditForm
                  key={language.value}
                  review={review}
                  onUpdated={fetchReview}
                  onDeleted={() => router.push("/site-admin/reviews")}
                />
              )}
            </Stack>
          </CardLayout>
        </Box>
      </Box>
    </div>
  );
}
