"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/common/Icons";
import { heroStudentImages } from "@/data/heroStudents";
import { SectionHeading } from "./SectionHeading";

const teamRowOne = heroStudentImages.slice(0, 31);
const teamRowTwo = heroStudentImages.slice(31, 61);

export function OurTeam() {
  const loopRowOne = [...teamRowOne, ...teamRowOne];
  const loopRowTwo = [...teamRowTwo, ...teamRowTwo];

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
          <Link className="prog-view-all-pill" href="/placement/">
            View All Placements <ArrowRight width={15} height={15} />
          </Link>
        </div>

        {/* Opposing Dual-Row Showcase Inside Shell for Left & Right Padding */}
        <div className="our-team-marquee-wrap">
          <div className="our-team-track our-team-left">
            {loopRowOne.map((imgName, idx) => {
              const slug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`team-r1-${imgName}-${idx}`}
                  href={`/placement/?student=${encodeURIComponent(slug)}#outcomes-title`}
                  className="our-team-card"
                >
                  <Image
                    src={`/images/hero-students/${imgName}`}
                    alt={`Talentele team member ${slug}`}
                    width={220}
                    height={144}
                    className="our-team-img"
                  />
                </Link>
              );
            })}
          </div>

          <div className="our-team-track our-team-right">
            {loopRowTwo.map((imgName, idx) => {
              const slug = imgName.replace(/\.webp$/, "");
              return (
                <Link
                  key={`team-r2-${imgName}-${idx}`}
                  href={`/placement/?student=${encodeURIComponent(slug)}#outcomes-title`}
                  className="our-team-card"
                >
                  <Image
                    src={`/images/hero-students/${imgName}`}
                    alt={`Talentele team member ${slug}`}
                    width={220}
                    height={144}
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
