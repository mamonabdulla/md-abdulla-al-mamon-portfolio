"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface ProjectGalleryProps {
  images: string[];
  title: string;
}

export default function ProjectGallery({
  images,
  title,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const totalImages = images.length;

  const currentIndex =
    totalImages > 0 ? activeIndex % totalImages : 0;

  /* Previous Screenshot */

  function previousImage() {
    if (totalImages < 2) return;

    setActiveIndex(
      (current) =>
        (current - 1 + totalImages) % totalImages
    );
  }

  /* Next Screenshot */

  function nextImage() {
    if (totalImages < 2) return;

    setActiveIndex(
      (current) => (current + 1) % totalImages
    );
  }

  /* Automatic Slideshow */

  useEffect(() => {
    if (
      totalImages < 2 ||
      isPreviewOpen ||
      isPaused
    ) {
      return;
    }

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex(
        (current) => (current + 1) % totalImages
      );
    }, 5000);

    return () => window.clearInterval(timer);
  }, [totalImages, isPreviewOpen, isPaused]);

  /* Fullscreen Keyboard Navigation */

  useEffect(() => {
    if (!isPreviewOpen || totalImages === 0) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (current) =>
            (current - 1 + totalImages) % totalImages
        );
      }

      if (event.key === "ArrowRight") {
        setActiveIndex(
          (current) => (current + 1) % totalImages
        );
      }
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isPreviewOpen, totalImages]);

  /* Empty Gallery Placeholder */

  if (totalImages === 0) {
    return (
      <div className="project-gallery__empty">

        <span
          className="project-gallery__empty-icon"
          aria-hidden="true"
        >
          ▧
        </span>

        <h4>Project screenshots</h4>

        <p>Visual preview coming soon.</p>

      </div>
    );
  }

  return (
    <div className="project-gallery">

      {/* Main Screenshot */}

      <div className="project-gallery__viewport">

        <button
          type="button"
          className="project-gallery__image-button"
          onClick={() => setIsPreviewOpen(true)}
          aria-label={`Enlarge ${title} screenshot`}
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} — Screenshot ${
              currentIndex + 1
            }`}
            fill
            quality={90}
            sizes="(max-width: 768px) 90vw, 45vw"
            className="project-gallery__image"
          />

          <span
            className="project-gallery__expand"
            aria-hidden="true"
          >
            ⤢
          </span>

        </button>

        {/* Previous / Next Buttons */}

        {totalImages > 1 && (
          <>
            <button
              type="button"
              className="project-gallery__arrow project-gallery__arrow--prev"
              onClick={previousImage}
              aria-label="Previous screenshot"
            >
              ‹
            </button>

            <button
              type="button"
              className="project-gallery__arrow project-gallery__arrow--next"
              onClick={nextImage}
              aria-label="Next screenshot"
            >
              ›
            </button>
          </>
        )}

        {/* Image Counter */}

        <span className="project-gallery__counter">
          {currentIndex + 1} / {totalImages}
        </span>

      </div>

      {/* Slider Navigation */}

      {totalImages > 1 && (
        <div className="project-gallery__navigation">

          <div className="project-gallery__dots">

            {images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={`project-gallery__dot ${
                  index === currentIndex
                    ? "project-gallery__dot--active"
                    : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`View screenshot ${
                  index + 1
                }`}
                aria-current={
                  index === currentIndex
                    ? "true"
                    : undefined
                }
              />
            ))}

          </div>

          <button
            type="button"
            className="project-gallery__pause"
            onClick={() =>
              setIsPaused((previous) => !previous)
            }
            aria-label={
              isPaused
                ? "Play slideshow"
                : "Pause slideshow"
            }
          >
            {isPaused ? "▶" : "Ⅱ"}
          </button>

        </div>
      )}

      {/* Fullscreen Image Preview */}

      {isPreviewOpen && (
        <div
          className="project-gallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot preview`}
          onClick={() => setIsPreviewOpen(false)}
        >

          {/* Close Button */}

          <button
            type="button"
            className="project-gallery__close"
            aria-label="Close image preview"
            onClick={() => setIsPreviewOpen(false)}
            autoFocus
          >
            ×
          </button>

          {/* Fullscreen Screenshot */}

          <div
            className="project-gallery__lightbox-image"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <Image
              src={images[currentIndex]}
              alt={`${title} — Full screenshot ${
                currentIndex + 1
              }`}
              fill
              quality={90}
              sizes="95vw"
              className="project-gallery__fullscreen"
            />

          </div>

          {/* Fullscreen Navigation */}

          {totalImages > 1 && (
            <>
              <button
                type="button"
                className="project-gallery__lightbox-prev"
                aria-label="Previous screenshot"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
              >
                ‹
              </button>

              <button
                type="button"
                className="project-gallery__lightbox-next"
                aria-label="Next screenshot"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
              >
                ›
              </button>
            </>
          )}

          {/* Fullscreen Caption */}

          <div className="project-gallery__lightbox-caption">
            {title} — {currentIndex + 1} / {totalImages}
          </div>

        </div>
      )}

    </div>
  );
}