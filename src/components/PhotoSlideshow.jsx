import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "./Button";
import companionshipImg from "../assets/companionship.webp";
import nursingImg from "../assets/nursing.webp";
import mobilityImg from "../assets/mobility.webp";
import bedsideImg from "../assets/bedside.webp";

const SLIDES = [
  {
    src: companionshipImg,
    alt: "Two people seated together in a living room.",
  },
  {
    src: nursingImg,
    alt: "Two people beside a wheelchair indoors.",
  },
  {
    src: mobilityImg,
    alt: "People beside a seated person in a wheelchair at home.",
  },
  {
    src: bedsideImg,
    alt: "People gathered beside a bed.",
  },
];

export function PhotoSlideshow() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setIsPlaying(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || isFocused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setIndex((prev) => (prev + 1) % SLIDES.length);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, isFocused, index]);

  const scrollPrev = () => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const scrollNext = () => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div className="min-w-0">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Precious Care photo collection"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsFocused(false);
          }
        }}
        onPointerDown={(e) => {
          if (e.target instanceof Element && !e.target.closest("button")) {
            setIsPlaying(false);
          }
        }}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={slide.alt}
                role="group"
                aria-roledescription="slide"
                aria-label={`Photo ${i + 1} of ${SLIDES.length}`}
                className="min-w-0 shrink-0 grow-0 basis-full"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={900}
                  height={1200}
                  className="block w-full aspect-[3/4] object-contain rounded-md bg-secondary"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 mt-3">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            aria-label="Previous photo"
            title="Previous photo"
          >
            <ArrowLeft />
          </Button>

          <div className="flex items-center gap-0">
            {SLIDES.map((slide, i) => (
              <Button
                key={slide.alt}
                variant="ghost"
                size="icon"
                className="size-8"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={index === i}
                title={`Photo ${i + 1}`}
              >
                <span
                  className={`size-2 rounded-full ${
                    index === i ? "bg-primary" : "bg-muted-foreground/40"
                  }`}
                />
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              title={isPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isPlaying ? <Pause /> : <Play />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              aria-label="Next photo"
              title="Next photo"
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <span
          className="sr-only"
          aria-live={isPlaying && !isHovered && !isFocused ? "off" : "polite"}
        >
          Photo {index + 1} of {SLIDES.length}
        </span>
      </div>

      <div className="photo-note">
        <span>Precious Care at Home Services</span>
        <span>People at the heart of care.</span>
      </div>
    </div>
  );
}
