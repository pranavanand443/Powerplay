"use client";

import Image from "next/image";
import { Heart, Share, X } from "lucide-react";
import { useCallback, useRef } from "react";
import { allPhotos, rooms } from "@/constants/listing";
import { useBodyLock } from "@/hooks/use-body-lock";
import { useFocusTrap } from "@/hooks/use-focus-trap";

type PhotoTourProps = {
  open: boolean;
  onClose: () => void;
  onOpenLightbox: (index: number) => void;
};

export function PhotoTour({ open, onClose, onOpenLightbox }: PhotoTourProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const roomRefs = useRef<Record<string, HTMLElement | null>>({});

  useBodyLock(open);
  useFocusTrap(dialogRef, open, onClose);

  const scrollToRoom = useCallback((room: string) => {
    const target = roomRefs.current[room];
    const scroller = scrollRef.current;
    if (!target || !scroller) {
      return;
    }
    scroller.scrollTo({
      top: target.offsetTop - 220,
      behavior: "smooth",
    });
  }, []);

  if (!open) {
    return null;
  }

  let runningIndex = 0;

  return (
    <div className="photo-tour" role="dialog" aria-modal="true" aria-label="Photo tour" ref={dialogRef}>
      <header className="tour-header">
        <button type="button" aria-label="Back" onClick={onClose} className="tour-icon">
          <X size={20} />
        </button>
        <h2>Photo tour</h2>
        <div className="tour-actions">
          <button type="button" aria-label="Share"><Share size={20} /></button>
          <button type="button" aria-label="Save"><Heart size={22} /></button>
        </div>
      </header>
      <div className="tour-scroll" id="tourScroll" ref={scrollRef}>
        <div className="tour-content">
          <div className="tour-thumbs" aria-label="Rooms">
            {rooms.map((room) => (
              <button type="button" key={room.name} onClick={() => scrollToRoom(room.name)}>
                <Image src={room.cover} alt="" width={112} height={105} />
                <span>{room.name}</span>
              </button>
            ))}
          </div>
          <div className="tour-room-list">
            {rooms.map((room) => {
              const startIndex = runningIndex;
              runningIndex += room.photos.length;
              return (
                <section
                  className="tour-room"
                  key={room.name}
                  ref={(node) => {
                    roomRefs.current[room.name] = node;
                  }}
                >
                  <div className="tour-room-text">
                    <h3>{room.name}</h3>
                    {room.details ? <p>{room.details}</p> : null}
                  </div>
                  <div className="tour-room-photos">
                    {room.photos.map((photo, index) => {
                      const absoluteIndex = startIndex + index;
                      const wide = index === 0 && room.photos.length !== 2;
                      return (
                        <button
                          type="button"
                          key={`${photo.src}-${index}`}
                          className={wide ? "wide" : ""}
                          aria-label={`Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 image ${absoluteIndex + 1}`}
                          onClick={() => onOpenLightbox(absoluteIndex)}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={wide ? 458 : 223}
                            height={wide ? 305 : 149}
                            loading="lazy"
                          />
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export { allPhotos };
