"use client";

import { useEffect, useRef } from "react";

/* =========================================
   ACADEMIC INFORMATION
========================================= */

const academicAreas = [
  "Data Structures",
  "Algorithms",
  "Database Systems",
  "Software Engineering",
  "Computer Networks",
  "Object-Oriented Programming",
];

/* =========================================
   EDUCATION COMPONENT
========================================= */

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  /* =========================================
     SCROLL REVEAL ANIMATION
  ========================================= */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("education--visible");

          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    section.classList.add("education--reveal-ready");

    observer.observe(section);

    return () => {
      observer.disconnect();

      section.classList.remove(
        "education--reveal-ready",
        "education--visible"
      );
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="education"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="education__container">

        {/* =====================================
            LEFT SIDE — SECTION HEADING
        ====================================== */}

        <div className="education__heading">

          <p className="education__eyebrow">

            <span
              className="education__eyebrow-line"
              aria-hidden="true"
            />

            06 / EDUCATION

          </p>

          <h2
            className="education__title"
            id="education-title"
          >
            Built on Knowledge.

            <br />

            <span className="education__title-accent">
              Driven by Curiosity.
            </span>
          </h2>

          <p className="education__intro">
            A strong academic foundation, complemented
            by continuous learning, practical development
            and a passion for software engineering.
          </p>

          {/* Learning Philosophy */}

          <div className="education__philosophy">

            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 7v14" />

              <path d="M3 18V5c4-1 7 0 9 2 2-2 5-3 9-2v13c-4-1-7 0-9 3-2-3-5-4-9-3Z" />
            </svg>

            <span>
              Always Learning. Always Evolving.
            </span>

          </div>

        </div>

        {/* =====================================
            RIGHT SIDE — ACADEMIC CARD
        ====================================== */}

        <div className="education__details">

          <div className="education__card">

            {/* Academic Card Header */}

            <div className="education__card-header">

              <div className="education__graduation-icon">

                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m2 9 10-5 10 5-10 5Z" />

                  <path d="M6 11v5c3 3 9 3 12 0v-5" />

                  <path d="M22 9v7" />
                </svg>

              </div>

              <div className="education__qualification">

                <p className="education__qualification-label">
                  ACADEMIC QUALIFICATION
                </p>

                <p className="education__qualification-title">
                  Bachelor of Science
                </p>

              </div>

              <span className="education__status">

                <span aria-hidden="true" />

                GRADUATED

              </span>

            </div>

            {/* Degree Information */}

            <h3 className="education__degree">
              Computer Science
              <br />
              and Engineering
            </h3>

            {/* =================================
                UNIVERSITY INFORMATION
            ================================= */}

            <div className="education__metadata">

              {/* University */}

              <div className="education__metadata-item">

                <div className="education__metadata-icon">

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m3 9 9-6 9 6" />

                    <path d="M4 9h16" />

                    <path d="M6 9v9" />

                    <path d="M10 9v9" />

                    <path d="M14 9v9" />

                    <path d="M18 9v9" />

                    <path d="M3 21h18" />

                    <path d="M4 18h16" />
                  </svg>

                </div>

                <div className="education__metadata-content">

                  <span className="education__metadata-label">
                    UNIVERSITY
                  </span>

                  <p className="education__institution">
                    American International
                    University-Bangladesh (AIUB)
                  </p>

                </div>

              </div>

              {/* Graduation Date */}

              <div className="education__metadata-item">

                <div className="education__metadata-icon">

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="16"
                      rx="2"
                    />

                    <path d="M16 3v4" />

                    <path d="M8 3v4" />

                    <path d="M3 11h18" />

                    <path d="m9 16 2 2 4-4" />
                  </svg>

                </div>

                <div className="education__metadata-content">

                  <span className="education__metadata-label">
                    GRADUATION
                  </span>

                  <p className="education__graduation-date">
                    December 2025
                  </p>

                </div>

              </div>

            </div>

            {/* Academic Description */}

            <p className="education__description">
              An academic foundation in computer science,
              software engineering and analytical
              problem-solving, with a continuing interest
              in building reliable and meaningful
              digital solutions.
            </p>

            {/* =================================
                CORE ACADEMIC AREAS
            ================================= */}

            <div className="education__academic-areas">

              <p className="education__areas-label">
                CORE ACADEMIC AREAS
              </p>

              <div className="education__tags">

                {academicAreas.map((area) => (
                  <span
                    className="education__tag"
                    key={area}
                  >
                    {area}
                  </span>
                ))}

              </div>

            </div>

            {/* Card Bottom Decoration */}

            <div
              className="education__card-footer"
              aria-hidden="true"
            >

              <span>COMPUTER SCIENCE & ENGINEERING</span>

              <span>2025</span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}