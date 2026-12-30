"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@/components/common/Icons";
import { heroStudentImages } from "@/data/heroStudents";
import { SectionHeading } from "./SectionHeading";

export function Alumni() {
  const rowRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  function scroll(dir: "left" | "right") {
    if (rowRef.current) {
      rowRef.current.scrollBy({
        left: dir === "left" ? -360 : 360,
        behavior: "smooth",
      });
    }
  }

  // Smooth continuous auto-scroll with pause on hover
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    let animId: number;
    let lastTime = performance.now();

    const step = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isHoveredRef.current && el) {
        // Move smoothly at ~36px per second
        el.scrollLeft += (delta / 1000) * 36;

        // When scrolled past half the duplicated list, reset seamlessly
        const half = el.scrollWidth / 3;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Triple all 61 WebP student placement images for a seamless continuous loop
  const displayAlumniImages = [
    ...heroStudentImages,
    ...heroStudentImages,
    ...heroStudentImages,
  ];

  return (
    <section className="section-home alumni-section" id="alumni">
      <div className="shell">
        <div className="section-top">
          <SectionHeading
            // eyebrow="COMMUNITY & OUTCOMES"
            title="Our Alumni Are Working At"
            highlight="Alumni Are Working At"
            description="Verified Talentele graduates placed across premier technology consulting and analytics organizations."
          />
          <div className="arrow-pair">
            <button
              type="button"
              aria-label="Previous alumni"
              onClick={() => scroll("left")}
            >
              <ChevronLeft width={20} height={20} />
            </button>
            <button
              type="button"
              aria-label="Next alumni"
              onClick={() => scroll("right")}
            >
              <ChevronRight width={20} height={20} />
            </button>
          </div>
        </div>

        {/* Real Alumni Profiles Carousel with Auto-Scroll & Interactive Tooltips */}
        <div
          className="alumni-carousel-wrapper"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isHoveredRef.current = true;
          }}
          onTouchEnd={() => {
            isHoveredRef.current = false;
          }}
        >
          <div
            className="alumni-row"
            ref={rowRef}
            aria-label="Alumni success gallery"
          >
            {displayAlumniImages.map((imgName, idx) => {
              const studentSlug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`${imgName}-${idx}`}
                  href={`/placement/?student=${encodeURIComponent(studentSlug)}#outcomes-title`}
                  className="alumni-profile"
                >
                  <div className="alumni-avatar-wrapper">
                    <Image
                      src={`/images/hero-students/${imgName}`}
                      alt={`Talentele placed alumni ${studentSlug}`}
                      width={196}
                      height={128}
                    />
                  </div>
                </Link>
              );
            })}
            <Link className="more-alumni" href="/placement/">
              +<small>View All Placements</small>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
