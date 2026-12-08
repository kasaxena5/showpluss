"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ASSETS } from "@/constants/assets";
import { ROUTES } from "@/constants/routes";
import "@/styles/hero.css";

const slides = [
  ASSETS.photographs.heroIndiaPavilion,
  ASSETS.photographs.showcaseTradeFair,
  ASSETS.photographs.heroChinaPavilion,
  ASSETS.photographs.heroExhibitionStand,
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const viewportId = useId();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section
      className="hero"
      aria-label="Exhibition highlights"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
          return;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          changeSlide(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        id={viewportId}
        className="hero-viewport"
        onTouchStart={(event) => {
          const touch = event.touches[0];
          touchStart.current = event.touches.length === 1
            ? { x: touch.clientX, y: touch.clientY }
            : null;
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          const touch = event.changedTouches[0];
          if (!start || !touch) {
            return;
          }
          const deltaX = touch.clientX - start.x;
          const deltaY = touch.clientY - start.y;
          if (Math.abs(deltaX) >= 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
            changeSlide(deltaX < 0 ? 1 : -1);
          }
        }}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div
          className="hero-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {slides.map((image, index) => (
            <div
              key={index}
              className="hero-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== activeSlide}
            >
              <Image
                className="hero-image"
                src={image}
                alt=""
                fill
                sizes="100vw"
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="hero-content">
        <h1 className="hero-heading">
          Join hands with us. Reach
          <br />
          global markets
        </h1>
        <Link href={ROUTES.sections.contact} className="hero-cta">
          Plan your next exhibition
        </Link>
      </div>
      <button
        type="button"
        className="hero-arrow hero-arrow-previous"
        aria-label="Previous slide"
        aria-controls={viewportId}
        onClick={() => changeSlide(-1)}
      >
        <Image src={ASSETS.icons.chevronLeft} alt="" width={24} height={24} />
      </button>
      <button
        type="button"
        className="hero-arrow hero-arrow-next"
        aria-label="Next slide"
        aria-controls={viewportId}
        onClick={() => changeSlide(1)}
      >
        <Image src={ASSETS.icons.chevronRight} alt="" width={24} height={24} />
      </button>
      <div className="hero-indicators" role="group" aria-label="Choose a slide">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className="hero-indicator"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeSlide ? "true" : undefined}
            aria-controls={viewportId}
            onClick={() => setActiveSlide(index)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="hero-status" aria-live="polite" aria-atomic="true">
        Slide {activeSlide + 1} of {slides.length}
      </p>
    </section>
  );
}
