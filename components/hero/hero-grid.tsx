"use client";

import Image from "next/image";
import { Grid3X3, Heart, Share } from "lucide-react";
import { heroPhotos } from "@/constants/listing";

type HeroGridProps = {
  onOpenTour: () => void;
  onOpenLightbox: (index: number) => void;
};

export function HeroGrid({ onOpenTour, onOpenLightbox }: HeroGridProps) {
  return (
    <section className="photos-section" id="photos" aria-label="Photos of this place">
      <div className="title-row">
        <h1>Romantic Jacuzzi 1BHK Candolim | Mirashya UG10</h1>
        <div className="title-actions">
          <button type="button">
            <Share size={16} />
            Share
          </button>
          <button type="button">
            <Heart size={16} />
            Save
          </button>
        </div>
      </div>
      <div className="hero-grid" id="heroGrid">
        {heroPhotos.map((src, index) => (
          <button
            type="button"
            key={src}
            className="hero-photo"
            aria-label={`Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image ${index + 1}`}
            onClick={() => onOpenLightbox(index)}
          >
            <Image src={src} alt="" fill sizes="560px" priority={index === 0} />
          </button>
        ))}
      </div>
      <button type="button" className="show-all-photos" id="showAllPhotos" onClick={onOpenTour}>
        <Grid3X3 size={16} />
        Show all photos
      </button>
    </section>
  );
}
