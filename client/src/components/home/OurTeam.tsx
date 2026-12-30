"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/common/Icons";
import { heroStudentImages } from "@/data/heroStudents";
import { SectionHeading } from "./SectionHeading";

export function OurTeam() {
  const loopImages = [...heroStudentImages, ...heroStudentImages];

  return (
    <section className="section-home our-team-section" id="our-team" aria-labelledby="our-team-title">
      <div className="shell">
        <div className="section-top">
          <SectionHeading
            eyebrow="TALENTELE COMMUNITY"
            title="Our Team"
            highlight="Team"
            description="Meet the Talentele learners, mentors, and placed professionals driving real career outcomes across top technology organizations."
          />
          <Link className="text-link" href="/placement/">
            View All Placements <ArrowRight width={17} height={17} />
          </Link>
        </div>

        {/* Single-Line Continuous Marquee (Matches Meet Our Expert Mentors Design) */}
        <div className="our-team-marquee-wrap">
          <div className="our-team-track our-team-left">
            {loopImages.map((imgName, idx) => {
              const slug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`team-${imgName}-${idx}`}
                  href={`/placement/?student=${encodeURIComponent(slug)}#outcomes-title`}
                  className="our-team-card"
                >
                  <Image
                    src={`/images/hero-students/${imgName}`}
                    alt={`Talentele team member ${slug}`}
                    width={260}
                    height={170}
                    className="our-team-img"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurTeam;
