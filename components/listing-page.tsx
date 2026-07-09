"use client";

import { useCallback, useMemo, useState } from "react";
import { SiteHeader } from "@/components/header/site-header";
import { StickyNav } from "@/components/header/sticky-nav";
import { HeroGrid } from "@/components/hero/hero-grid";
import { BookingColumn } from "@/components/booking/booking-card";
import {
  HostSection,
  ListingDetails,
  LocationSection,
  NearbyStays,
  ReviewsSection,
  ThingsToKnow,
} from "@/components/listing/listing-sections";
import { Lightbox } from "@/components/gallery/lightbox";
import { PhotoTour } from "@/components/gallery/photo-tour";
import { allPhotos, heroPhotos } from "@/constants/listing";

export function ListingPage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const heroToGalleryIndex = useMemo(
    () => heroPhotos.map((src) => Math.max(0, allPhotos.findIndex((photo) => photo.src === src))),
    [],
  );

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const openHeroLightbox = useCallback(
    (heroIndex: number) => {
      setLightboxIndex(heroToGalleryIndex[heroIndex] ?? 0);
    },
    [heroToGalleryIndex],
  );

  return (
    <>
      <SiteHeader />
      <StickyNav />
      <main id="main">
        <div className="page-shell">
          <HeroGrid onOpenTour={() => setTourOpen(true)} onOpenLightbox={openHeroLightbox} />
          <div className="content-grid">
            <ListingDetails />
            <BookingColumn />
          </div>
          <ReviewsSection />
          <LocationSection />
          <HostSection />
          <ThingsToKnow />
          <NearbyStays />
        </div>
      </main>
      <PhotoTour
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        onOpenLightbox={openLightbox}
      />
      <Lightbox
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </>
  );
}
