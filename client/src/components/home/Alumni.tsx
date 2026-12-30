"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "@/components/common/Icons";
import { heroStudentImages } from "@/data/heroStudents";
import { SectionHeading } from "./SectionHeading";

const alumniRowOne = heroStudentImages.slice(0, 31);
const alumniRowTwo = heroStudentImages.slice(31, 61);

export function Alumni() {
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  function scroll(dir: "left" | "right") {
    const offset = dir === "left" ? -360 : 360;
    rowOneRef.current?.scrollBy({ left: offset, behavior: "smooth" });
    rowTwoRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  // Smooth continuous auto-scroll for both rows with pause on hover
  useEffect(() => {
    const el1 = rowOneRef.current;
    const el2 = rowTwoRef.current;
    if (!el1 && !el2) return;

    let animId: number;
    let lastTime = performance.now();

    const step = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isHoveredRef.current) {
        const px = (delta / 1000) * 34;
        if (el1) {
          el1.scrollLeft += px;
          const third1 = el1.scrollWidth / 3;
          if (el1.scrollLeft >= third1) {
            el1.scrollLeft -= third1;
          }
        }
        if (el2) {
          el2.scrollLeft += px * 0.85;
          const third2 = el2.scrollWidth / 3;
          if (el2.scrollLeft >= third2) {
            el2.scrollLeft -= third2;
          }
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, []);

  const displayRowOne = [...alumniRowOne, ...alumniRowOne, ...alumniRowOne];
  const displayRowTwo = [...alumniRowTwo, ...alumniRowTwo, ...alumniRowTwo];

  return (
    <section className="section-home alumni-section" id="alumni">
      <div className="shell">
        <div className="section-top">
          <SectionHeading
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

        {/* Two-Row Alumni Profiles Carousel */}
        <div
          className="alumni-carousel-wrapper alumni-two-line-wrapper"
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
          {/* Row 1 */}
          <div
            className="alumni-row"
            ref={rowOneRef}
            aria-label="Alumni success gallery row 1"
          >
            {displayRowOne.map((imgName, idx) => {
              const studentSlug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`r1-${imgName}-${idx}`}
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
          </div>

          {/* Row 2 */}
          <div
            className="alumni-row"
            ref={rowTwoRef}
            aria-label="Alumni success gallery row 2"
          >
            {displayRowTwo.map((imgName, idx) => {
              const studentSlug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`r2-${imgName}-${idx}`}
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
