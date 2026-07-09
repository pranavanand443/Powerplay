"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Grid3X3, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { allPhotos } from "@/constants/listing";
import { useBodyLock } from "@/hooks/use-body-lock";
import { useFocusTrap } from "@/hooks/use-focus-trap";

type LightboxProps = {
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function Lightbox({ index, onClose, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const photo = open ? allPhotos[index] : null;

  useBodyLock(open);
  useFocusTrap(dialogRef, open, onClose);

  const step = useCallback(
    (delta: number) => {
      if (index === null) {
        return;
      }
      const next = Math.min(Math.max(index + delta, 0), allPhotos.length - 1);
      onChange(next);
    },
    [index, onChange],
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, step]);

  if (!open || !photo) {
    return null;
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" ref={dialogRef}>
      <header className="lightbox-header">
        <button type="button" aria-label="Show all photos" onClick={onClose}>
          <Grid3X3 size={20} />
        </button>
        <h2>{photo.room}</h2>
        <div>
          <span>{index + 1} of {allPhotos.length}</span>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
      </header>
      <button
        type="button"
        className="lightbox-nav prev"
        aria-label="Previous"
        disabled={index === 0}
        onClick={() => step(-1)}
      >
        <ChevronLeft size={26} />
      </button>
      <div className="lightbox-stage">
        <Image src={photo.src} alt={photo.alt} width={1100} height={825} priority />
      </div>
      <button
        type="button"
        className="lightbox-nav next"
        aria-label="Next"
        disabled={index === allPhotos.length - 1}
        onClick={() => step(1)}
      >
        <ChevronRight size={26} />
      </button>
    </div>
  );
}
