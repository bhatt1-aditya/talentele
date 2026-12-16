"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock,
  GraduationCap,
  MapPin,
} from "@/components/common/Icons";
import { ToolLogo } from "@/components/common/ToolLogo";
import { upcomingCohorts, type CohortItem } from "@/data/cohorts";
import { serverApi } from "@/lib/server-api";
import { SectionHeading } from "./SectionHeading";

const cohortHighlightsStrip: {
  title: string;
  subtitle: string;
  icon: ReactNode;
}[] = [
  {
    title: "Expert Trainers",
    subtitle: "Industry Professionals",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 13.5 7 22l5-2.5L17 22l-1.5-8.5" fill="#F52D46" />
        <circle cx="12" cy="9" r="6.5" fill="#FFE4E8" stroke="#F52D46" strokeWidth="1.6" />
        <circle cx="12" cy="9" r="3.5" fill="#F52D46" />
        <path d="m10.7 9 .9.9 1.8-1.9" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Hands-on Projects",
    subtitle: "Real-World Experience",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" stroke="#B8042A" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="3" y="6" width="18" height="14" rx="2.5" fill="#F52D46" />
        <path d="M3 10.5h18" stroke="#FFE4E8" strokeWidth="1.4" />
        <rect x="10.2" y="9" width="3.6" height="3" rx="0.8" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    title: "Certification",
    subtitle: "Boost Your Career",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 14.5 7.5 22l4.5-2.2L16.5 22 15 14.5" fill="#D9052E" />
        <path
          d="M12 2.5 14.1 4l2.5-.3.9 2.4 2.2 1.2-.6 2.5 1.1 2.3-1.8 1.8.2 2.5-2.5.6-1.4 2.1-2.5-.7-2.5.7-1.4-2.1-2.5-.6.2-2.5-1.8-1.8 1.1-2.3-.6-2.5 2.2-1.2.9-2.4 2.5.3L12 2.5Z"
          fill="#F52D46"
        />
        <circle cx="12" cy="10.8" r="3.4" fill="#FFFFFF" />
        <path d="m10.6 10.9 1 1 2-2" stroke="#F52D46" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Dedicated Support",
    subtitle: "From Enrolment to Placement",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13" stroke="#B8042A" strokeWidth="2" strokeLinecap="round" />
        <rect x="3" y="11.5" width="3.5" height="6" rx="1.75" fill="#F52D46" />
        <rect x="17.5" y="11.5" width="3.5" height="6" rx="1.75" fill="#F52D46" />
        <path d="M19 17.5c0 2-1.6 3.5-4.5 3.5H12" stroke="#B8042A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="21" r="1.4" fill="#F52D46" />
      </svg>
    ),
  },
];

const filterCategories = [
  "All Programs",
  "Data & Analytics",
  "AI & Machine Learning",
  "Business Intelligence",
  "Enterprise Software",
];

export function Cohorts() {
  const [activeCategory, setActiveCategory] = useState("All Programs");
  const [showAll, setShowAll] = useState(false);
  const [cohortList, setCohortList] = useState<CohortItem[]>(upcomingCohorts);

  useEffect(() => {
    const mergeWithSeed = (items: any[]) =>
      items.map((item: any) => {
        const seed = upcomingCohorts.find((c) => c.slug === item.slug || c.id === item.id);
        if (!seed) return item;
        return {
          ...seed,
          ...item,
          category: item.category || seed.category,
        };
      });

    // 1. Hydrate from localStorage
    try {
      const stored = localStorage.getItem("talentele_admin_cohorts");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCohortList(mergeWithSeed(parsed));
        }
      }
    } catch {}

    // 2. Fetch from server API in background
    serverApi.getCohorts().then((res) => {
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setCohortList(mergeWithSeed(res.data));
        try {
          localStorage.setItem("talentele_admin_cohorts", JSON.stringify(res.data));
        } catch {}
      }
    }).catch(() => {});
  }, []);

  function matchesCategory(cohort: CohortItem, categoryTab: string) {
    if (categoryTab === "All Programs") return true;
    const cat = (cohort.category || "").toLowerCase();
    const title = (cohort.courseTitle || "").toLowerCase();
    if (categoryTab === "Data & Analytics") {
      return cat.includes("data & analytics") || cat.includes("analytics");
    }
    if (categoryTab === "AI & Machine Learning") {
      return cat.includes("ai") || cat.includes("machine learning") || title.includes("data science") || title.includes("ai");
    }
    if (categoryTab === "Business Intelligence") {
      return cat.includes("business intelligence") || cat.includes("bi") || title.includes("power bi") || title.includes("business analytics");
    }
    if (categoryTab === "Enterprise Software") {
      return cat.includes("enterprise") || cat.includes("sap") || title.includes("sap") || title.includes("testing");
    }
    return cohort.category === categoryTab;
  }

  const filteredCohorts = cohortList.filter((c) => matchesCategory(c, activeCategory));

  const displayedCohorts = showAll ? filteredCohorts : filteredCohorts.slice(0, 4);

  return (
    <section className="section-home cohorts-section" id="upcoming-batches" aria-labelledby="cohorts-title">
      <div className="shell">
        {/* Section Header */}
        <div className="section-top">
          <SectionHeading
            title="Upcoming Courses and Batches"
            highlight="Courses and Batches"
            description="Explore our upcoming training programs, available learning formats and batch schedules. Connect with our team for confirmed admission dates."
          />
          <Link className="prog-view-all-pill" href="/courses/">
            View All Courses <ArrowRight width={15} height={15} />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="cohort-filter-bar prog-filter-bar" role="tablist" aria-label="Course categories">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
              className={`cohort-filter-btn ${activeCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Structured Course Batch Table Card (With Start Date, Without Key Tools & Schedule, With Real Brand Icons) */}
        <div className="prog-table-card" role="tabpanel">
          <div className="prog-table-header" aria-hidden="true">
            <div className="prog-th">
              <GraduationCap width={16} height={16} />
              <span>Course Name</span>
            </div>
            <div className="prog-th">
              <CalendarDays width={15} height={15} />
              <span>Start Date</span>
            </div>
            <div className="prog-th">
              <Clock width={15} height={15} />
              <span>Duration</span>
            </div>
            <div className="prog-th">
              <MapPin width={15} height={15} />
              <span>Mode</span>
            </div>
            <div className="prog-th prog-th-action">
              <span>Action</span>
            </div>
          </div>

          <div className="prog-table-body">
            {displayedCohorts.map((cohort) => (
              <article key={cohort.id} className="prog-table-row">
                {/* Course Name & Real Icon */}
                <div className="prog-td prog-td-name">
                  <span className="prog-row-icon-badge" aria-hidden="true">
                    <ToolLogo name={cohort.courseTitle} width={24} height={24} />
                  </span>
                  <div className="prog-row-text">
                    <h3>{cohort.courseTitle}</h3>
                    <p>{cohort.summary}</p>
                  </div>
                </div>

                {/* Start Date */}
                <div className="prog-td prog-td-meta">
                  <CalendarDays width={15} height={15} className="prog-meta-icon" aria-hidden="true" />
                  <div>
                    <strong className="prog-start-date-val">{cohort.startDate || "Upcoming Batch"}</strong>
                    <span>Next Cohort</span>
                  </div>
                </div>

                {/* Duration */}
                <div className="prog-td prog-td-meta">
                  <Clock width={15} height={15} className="prog-meta-icon" aria-hidden="true" />
                  <div>
                    <strong>{cohort.duration}</strong>
                  </div>
                </div>

                {/* Mode */}
                <div className="prog-td prog-td-meta">
                  <MapPin width={15} height={15} className="prog-meta-icon" aria-hidden="true" />
                  <div>
                    <strong>{cohort.mode}</strong>
                  </div>
                </div>

                {/* Action */}
                <div className="prog-td prog-td-action">
                  <Link
                    href={`/contact-us/?course=${cohort.slug}`}
                    className="prog-row-cta-btn"
                  >
                    <span>Enquire for Batch</span>
                    <ArrowRight width={14} height={14} />
                  </Link>
                  <Link href={`/${cohort.slug}-course/`} className="prog-row-syllabus-link">
                    <span>View Syllabus</span>
                    <ChevronRight width={13} height={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Show More / Show Less Toggle Button */}
        {filteredCohorts.length > 4 && (
          <div className="cohort-toggle-wrap">
            <button
              type="button"
              className="cohort-toggle-btn"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
            >
              <span>
                {showAll
                  ? "Show Less Batches"
                  : `View More Batches (+${filteredCohorts.length - 4} More)`}
              </span>
              <ChevronDown
                width={16}
                height={16}
                className={`cohort-toggle-icon ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}

        {/* Bottom Feature Strip Card */}
        <div className="prog-bottom-strip">
          <div className="prog-strip-items">
            {cohortHighlightsStrip.map((item) => (
              <div key={item.title} className="prog-strip-item">
                <span className="prog-strip-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="prog-strip-text">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
            ))}
          </div>

          <Link href="/courses/" className="prog-strip-explore-btn">
            <span>Explore More Courses</span>
            <ArrowRight width={15} height={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cohorts;
