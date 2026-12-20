"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BarChart3,
  Clock3,
  Network,
  Play,
  Sparkles,
  Users,
  Youtube,
} from "@/components/common/Icons";
import { QuickEnquiryCard } from "@/components/common/QuickEnquiryCard";
import { site } from "@/data/site";

function AtomIcon({ width = 22, height = 22, className = "" }: { width?: number; height?: number; className?: string }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)" />
    </svg>
  );
}

const popularPrograms = [
  {
    id: "data-analytics",
    title: "Data Analytics",
    sub: "SQL · Power BI · Excel",
    href: "/data-analytics-course/",
    icon: BarChart3,
    themeClass: "popular-theme-blue",
  },
  {
    id: "data-science",
    title: "Data Science",
    sub: "Python · ML · Stats",
    href: "/data-science-course/",
    icon: AtomIcon,
    themeClass: "popular-theme-red",
  },
  {
    id: "gen-ai",
    title: "Gen AI / Agentic AI",
    sub: "LLMs · RAG · Agents",
    href: "/generative-ai-course/",
    icon: Sparkles,
    themeClass: "popular-theme-cyan",
  },
  {
    id: "sap",
    title: "SAP",
    sub: "MM, SD, FICO, TRM, ABAP, PP",
    href: "/sap-course/",
    icon: Network,
    themeClass: "popular-theme-navy",
    isSap: true,
  },
];

const youtubeHref =
  site.social.find((s) => s.label === "YouTube")?.href ?? "https://www.youtube.com/";

const heroStudentImages = [
  "abhijeet.jpg", "abhishek-1.jpg", "abhishek2.jpg", "ambit-1.jpg", "ambit.jpg",
  "amulya.jpg", "antaryami.jpg", "arpita-1.jpg", "bighnesar.jpg", "chandan.jpg",
  "charan.jpg", "deepak.jpg", "deepti-2.jpg", "devi.jpg", "dibya.jpg",
  "durga.jpg", "gangadhar.jpg", "gopal.jpg", "harish.jpg", "koel.jpg",
  "laxmipriya.jpg", "manas.jpg", "monalisha-2.jpg", "monalisha.jpg", "nishank.jpg",
  "pavan.jpg", "payal.jpg", "pritikant.jpg", "priyanka.png", "priyaranjan.jpg",
  "puja.jpg", "rojaline.jpg", "rosan.jpg", "sachikant.jpg", "sambit-1.jpg",
  "sambit.jpg", "sandeep.jpg", "sangita.jpg", "satayjit.jpg", "satya.jpg",
  "satyabira.jpg", "seetal.jpg", "shurti.jpg", "sibasankar.jpg", "sikan.jpg",
  "sohil.jpg", "soumya.jpg", "srilipa.jpg", "subhashis.jpg", "subhashish.jpg",
  "subhashree.jpg", "suchismita.jpg", "sujit.jpg", "suraj.jpg", "surya.jpg",
  "suryakant-1.jpg", "suryakanta.jpg", "tanmayi.jpg", "tapas.jpg", "tathgat.jpg",
  "vikas.jpg",
].map((name) => (name === "priyanka.png" ? "priyanka.jpg" : name));

const heroStudentRows = [
  { items: heroStudentImages.slice(0, 13), dir: "left" as const, speedClass: "hero-row-slow" },
  { items: heroStudentImages.slice(13, 25), dir: "right" as const, speedClass: "hero-row-med" },
  { items: heroStudentImages.slice(25, 37), dir: "left" as const, speedClass: "hero-row-fast" },
  { items: heroStudentImages.slice(37, 49), dir: "right" as const, speedClass: "hero-row-slow" },
  { items: heroStudentImages.slice(49, 61), dir: "left" as const, speedClass: "hero-row-med" },
];

const heroStats = [
  {
    target: 700,
    suffix: "+",
    useIndianFormat: false,
    value: "700+",
    label: "Learners Trained",
    sub: "",
    icon: Users,
    iconClass: "hero-stat-icon-blue",
  },
  {
    target: 100000,
    suffix: "+",
    useIndianFormat: true,
    value: "1,00,000+",
    label: "Training Hours",
    sub: "",
    icon: Clock3,
    iconClass: "hero-stat-icon-purple",
  },
  {
    target: 120,
    suffix: "+",
    useIndianFormat: false,
    value: "120+",
    label: "Learners Placed",
    sub: "in Top MNCs",
    icon: Award,
    iconClass: "hero-stat-icon-amber",
  },
  {
    target: 15,
    suffix: "K+",
    useIndianFormat: false,
    value: "15K+",
    label: "YouTube Subscribers",
    sub: "(Talentele Learning)",
    icon: Youtube,
    iconClass: "hero-stat-icon-youtube",
    href: youtubeHref,
  },
];

export function Hero() {
  const statsBarRef = useRef<HTMLDivElement>(null);
  const [statsInView, setStatsInView] = useState(false);
  const [statDisplays, setStatDisplays] = useState<string[]>(() =>
    heroStats.map((s) => "0" + s.suffix)
  );

  useEffect(() => {
    const el = statsBarRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
        } else {
          setStatsInView(false);
          setStatDisplays(heroStats.map((s) => "0" + s.suffix));
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!statsInView) return;

    const duration = 1800;
    const startTime = performance.now();
    let animId: number;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 4);

      setStatDisplays(
        heroStats.map((s) => {
          if (progress >= 1) return s.value;
          const current = Math.floor(eased * s.target);
          const formatted = s.useIndianFormat
            ? current.toLocaleString("en-IN")
            : String(current);
          return formatted + s.suffix;
        })
      );

      if (progress < 1) {
        animId = requestAnimationFrame(update);
      }
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [statsInView]);

  return (
    <section className="hero-modern-section hero-fullbleed-section" id="home">
      {/* Animated Multi-Row Student Placement Wall (Left-Right Marquee + Top-Bottom Float) */}
      <div className="hero-bg-media hero-wall-container" aria-hidden="true">
        <div className="hero-wall-float">
          {heroStudentRows.map((row, rowIdx) => {
            const loopItems = [...row.items, ...row.items];
            return (
              <div
                key={`hero-row-${rowIdx}`}
                className={`hero-wall-row ${
                  row.dir === "left" ? "hero-marquee-left" : "hero-marquee-right"
                } ${row.speedClass}`}
              >
                {loopItems.map((imgName, idx) => (
                  <div key={`${rowIdx}-${imgName}-${idx}`} className="hero-wall-card">
                    <img
                      src={`/images/hero-students/${imgName}`}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className="hero-wall-img"
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div className="hero-bg-overlay" />
      </div>

      <div className="shell hero-fullbleed-shell hero-modern-shell">
        {/* Main 2-Column Grid: Left (Headline + CTAs + Popular Programs) vs Right (Quick Enquiry Form) */}
        <div className="hero-main-grid hero-fullbleed-grid hero-ref-grid">
          <div className="hero-left-column hero-left-editorial hero-ref-left">
            <span className="hero-editorial-kicker">
              CAREER-FIRST TECHNOLOGY EDUCATION
            </span>

            <h1 className="hero-modern-title hero-title-light hero-ref-title">
              Build In-Demand Tech Skills
              <span className="hero-ref-title-line2">
                <span className="hero-ref-domains">Data AI SAP</span>{" "}
                <span className="hero-ref-with">with</span>{" "}
                <span className="hero-highlight-accent hero-ref-brand">
                  Talentele
                  <svg
                    className="hero-brand-swoosh"
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9.5C48 2.5 126 1.5 177 7.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="hero-modern-desc hero-desc-light">
              Practical, industry-aligned programs designed to move your career forward.
            </p>

            {/* Action Buttons */}
            <div className="hero-cta-left-row">
              <div className="hero-cta-group hero-cta-group-left">
                <Link className="btn-primary hero-btn-cta hero-btn-sharp" href="/courses/">
                  Explore Courses <ArrowRight width={17} height={17} />
                </Link>
                <Link className="hero-btn-story hero-btn-story-dark hero-btn-sharp" href="/about-us/">
                  <span className="story-play-icon">
                    <span className="story-play-pulse" aria-hidden="true" />
                    <Play width={13} height={13} className="fill-current story-play-svg" />
                  </span>
                  <span>Watch Our Story</span>
                </Link>
              </div>
            </div>

            {/* Our Popular Programs — Positioned on the Left Column below Headline */}
            <div className="hero-popular-section">
              <div className="hero-popular-header">
                <div className="hero-popular-heading">
                  <span className="hero-popular-bar" aria-hidden="true" />
                  <span>Our Popular Programs</span>
                </div>

              </div>

              <div className="hero-popular-grid">
                {popularPrograms.map((prog) => {
                  const IconComponent = prog.icon;
                  return (
                    <Link
                      key={prog.id}
                      href={prog.href}
                      className={`hero-popular-card ${prog.themeClass}`}
                    >
                      <span className="hero-popular-accent-line" aria-hidden="true" />
                      <div className="hero-popular-top">
                        <span className="hero-popular-icon-wrap">
                          {prog.isSap ? (
                            <span className="hero-sap-badge">SAP</span>
                          ) : (
                            <IconComponent width={17} height={17} className="hero-popular-svg" />
                          )}
                        </span>
                        <ArrowRight width={13} height={13} className="hero-popular-arrow" />
                      </div>

                      <div className="hero-popular-body">
                        <span className="hero-popular-title">{prog.title}</span>
                        {prog.sub ? (
                          <span className="hero-popular-sub">{prog.sub}</span>
                        ) : null}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Enquiry Form Card */}
          <div className="hero-right-column">
            <QuickEnquiryCard />
          </div>
        </div>

        {/* Bottom Full-Width Stats Bar */}
        <div
          ref={statsBarRef}
          className="hero-stats-bar"
          aria-label="Talentele key impact metrics"
        >
          {heroStats.map((stat, idx) => {
            const IconComponent = stat.icon;
            const inner = (
              <>
                <span className={`hero-stat-icon ${stat.iconClass}`} aria-hidden="true">
                  <IconComponent width={24} height={24} />
                </span>
                <div className="hero-stat-text">
                  <strong className="hero-stat-value">{statDisplays[idx]}</strong>
                  <span className="hero-stat-label">
                    {stat.label}
                    {stat.sub ? <span className="hero-stat-sub"> {stat.sub}</span> : null}
                  </span>
                </div>
              </>
            );

            return (
              <div
                key={stat.label}
                className={`hero-stat-item ${idx > 0 ? "hero-stat-divider" : ""}`}
              >
                {stat.href ? (
                  <Link
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-stat-link"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="hero-stat-inner">{inner}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hero;
