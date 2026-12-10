"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cloud,
  CodeXml,
  Play,
  ShieldCheck,
  Sparkles,
} from "@/components/common/Icons";
import { QuickEnquiryCard } from "@/components/common/QuickEnquiryCard";

const heroPrograms = [
  {
    num: "01",
    title: "Full Stack Development",
    desc: "Build modern, production-ready web applications.",
    href: "/courses/",
    icon: CodeXml,
    colorTheme: "prog-theme-blue",
    animClass: "icon-anim-code",
  },
  {
    num: "02",
    title: "Data Science & AI",
    desc: "Turn data into intelligent, real-world solutions.",
    href: "/generative-ai-course/",
    icon: Sparkles,
    colorTheme: "prog-theme-purple",
    animClass: "icon-anim-sparkle",
  },
  {
    num: "03",
    title: "Cloud & DevOps",
    desc: "Deploy, automate and scale modern technology.",
    href: "/courses/",
    icon: Cloud,
    colorTheme: "prog-theme-cyan",
    animClass: "icon-anim-cloud",
  },
  {
    num: "04",
    title: "Software Testing",
    desc: "Create reliable products with industry-led QA skills.",
    href: "/software-testing-course/",
    icon: ShieldCheck,
    colorTheme: "prog-theme-emerald",
    animClass: "icon-anim-shield",
  },
];

export function Hero() {
  return (
    <section className="hero-modern-section hero-fullbleed-section" id="home">
        {/* Full-bleed Hall of Excellence Background Wall */}
        <div className="hero-bg-media" aria-hidden="true">
          <Image
            src="/images/hall-of-excellence-poster.jpg"
            alt=""
            fill
            sizes="100vw"
            className="hero-bg-img"
            priority
          />
          <div className="hero-bg-overlay" />
        </div>

        <div className="shell hero-fullbleed-shell hero-modern-shell">
          {/* Main Grid Over Image: Left (Headline + Subtitle + Buttons) vs Right (Quick Enquiry Form) */}
          <div className="hero-main-grid hero-fullbleed-grid">
            <div className="hero-left-column hero-left-editorial">
              <span className="hero-editorial-kicker">
                CAREER-FIRST TECHNOLOGY EDUCATION
              </span>

              <h1 className="hero-modern-title hero-title-light">
                Learn Today&apos;s{" "}
                <span className="hero-highlight-accent">Emerging Technologies</span>
                <span className="hero-title-break hero-break-light">
                  Turn Your Learning into Career Opportunities.
                </span>
              </h1>

              <p className="hero-modern-desc hero-desc-light">
                Practical, industry-aligned programs designed to move your career forward.
              </p>

              {/* Action Buttons (Left aligned under text, matching reference layout) */}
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
            </div>

            {/* Right Column Over Image: Quick Enquiry Form Card */}
            <div className="hero-right-column">
              <QuickEnquiryCard />
            </div>
          </div>

          {/* 4 Courses in 1 Line Column Format Over Bottom of Hero */}
          <div className="hero-programs-one-line hero-programs-on-dark">
            {heroPrograms.map((prog) => {
              const IconComponent = prog.icon;
              return (
                <Link
                  key={prog.num}
                  href={prog.href}
                  className={`hero-prog-card hero-prog-card-sm-line ${prog.colorTheme}`}
                >
                  <div className="prog-card-top">
                    <span className={`prog-card-icon-wrap ${prog.animClass}`}>
                      <IconComponent width={16} height={16} className="prog-icon-svg" />
                    </span>
                    <span className="prog-card-num">{prog.num}</span>
                  </div>

                  <div className="prog-card-body">
                    <h3 className="prog-card-title">{prog.title}</h3>
                    <p className="prog-card-desc">{prog.desc}</p>
                  </div>

                  <div className="prog-card-footer">
                    <span className="prog-card-link">
                      Explore course <ArrowRight width={11} height={11} className="prog-card-arrow" />
                    </span>
                  </div>

                  <div className="prog-card-corner-shape" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
  );
}

export default Hero;
