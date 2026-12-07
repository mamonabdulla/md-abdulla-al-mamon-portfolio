"use client";

import { useEffect, useRef } from "react";

/* =========================================
   DEVELOPMENT PROCESS DATA
========================================= */

const processSteps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "Understand requirements, define the scope and identify the right solution before development begins.",
    tags: ["Requirements", "Strategy"],
    icon: "planning",
  },
  {
    number: "02",
    title: "System Architecture",
    description:
      "Design scalable application structures, database models and reliable system connections.",
    tags: ["System Design", "Database"],
    icon: "architecture",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Build thoughtful interfaces and maintainable application logic with clean, structured code.",
    tags: ["Frontend", "Backend"],
    icon: "development",
  },
  {
    number: "04",
    title: "Testing & Validation",
    description:
      "Validate APIs, application functionality, security requirements and critical edge cases.",
    tags: ["API Testing", "Quality Assurance"],
    icon: "testing",
  },
  {
    number: "05",
    title: "Optimization & Debugging",
    description:
      "Identify root causes, resolve technical issues and improve application performance.",
    tags: ["Performance", "Debugging"],
    icon: "debugging",
  },
  {
    number: "06",
    title: "Deployment & Evolution",
    description:
      "Prepare applications for production, manage releases and continuously improve the system.",
    tags: ["Deployment", "Maintenance"],
    icon: "deployment",
  },
];

/* =========================================
   PROCESS SVG ICONS
========================================= */

function ProcessIcon({ icon }: { icon: string }) {
  const iconProps = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "planning":
      return (
        <svg {...iconProps}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <rect x="9" y="2" width="6" height="4" rx="1" />
          <path d="m8 11 1 1 2-2" />
          <path d="M13 11h3" />
          <path d="m8 16 1 1 2-2" />
          <path d="M13 16h3" />
        </svg>
      );

    case "architecture":
      return (
        <svg {...iconProps}>
          <rect x="9" y="2" width="6" height="6" rx="1" />
          <rect x="2" y="16" width="6" height="6" rx="1" />
          <rect x="16" y="16" width="6" height="6" rx="1" />
          <path d="M12 8v4" />
          <path d="M5 16v-4h14v4" />
        </svg>
      );

    case "development":
      return (
        <svg {...iconProps}>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
        </svg>
      );

    case "testing":
      return (
        <svg {...iconProps}>
          <path d="M9 3h6" />
          <path d="M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3" />
          <path d="M7 15h10" />
          <path d="M10 18h.01" />
          <path d="M15 17h.01" />
        </svg>
      );

    case "debugging":
      return (
        <svg {...iconProps}>
          <rect x="8" y="7" width="8" height="13" rx="4" />
          <path d="m9 3 2 4" />
          <path d="m15 3-2 4" />
          <path d="M3 10h5" />
          <path d="M16 10h5" />
          <path d="M3 15h5" />
          <path d="M16 15h5" />
          <path d="m5 21 4-3" />
          <path d="m19 21-4-3" />
          <path d="M12 11v9" />
        </svg>
      );

    case "deployment":
      return (
        <svg {...iconProps}>
          <path d="M12 15 9 12a18 18 0 0 1 5-7c3-2 7-2 7-2s0 4-2 7a18 18 0 0 1-7 5Z" />
          <path d="m9 12-5 1 3-5 5-1" />
          <path d="m12 15-1 5 5-3 1-5" />
          <circle cx="16" cy="8" r="2" />
          <path d="M7 17c-3 0-4 4-4 4s4-1 4-4Z" />
        </svg>
      );

    default:
      return null;
  }
}

/* =========================================
   PROCESS COMPONENT
========================================= */

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  /* =========================================
     SCROLL REVEAL ANIMATION
  ========================================= */

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const elements = section.querySelectorAll(
      "[data-process-reveal]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "process__reveal--visible"
            );

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add(
        "process__reveal--ready"
      );

      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      elements.forEach((element) => {
        element.classList.remove(
          "process__reveal--ready",
          "process__reveal--visible"
        );
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="process"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="process__container">

        {/* =====================================
            SECTION HEADER
        ====================================== */}

        <div
          className="process__section-header"
          data-process-reveal
        >

          <div className="process__heading">

            <p className="process__eyebrow">

              <span
                className="process__eyebrow-line"
                aria-hidden="true"
              />

              05 / HOW I WORK

            </p>

            <h2
              className="process__title"
              id="process-title"
            >
              From Concept.
              <br />

              <span className="process__title-accent">
                To Production.
              </span>
            </h2>

          </div>

          <p className="process__intro">
            A structured engineering workflow — from
            understanding the problem to delivering
            reliable, scalable solutions.
          </p>

        </div>

        {/* =====================================
            DEVELOPMENT WORKFLOW
        ====================================== */}

        <ol className="process__grid">

          {processSteps.map((step, index) => (
            <li
              className="process__step"
              key={step.number}
              data-process-reveal
              style={{
                transitionDelay: `${(index % 3) * 100}ms`,
              }}
            >

              {/* Card Header */}

              <div className="process__step-header">

                <div className="process__icon">

                  <ProcessIcon icon={step.icon} />

                </div>

                <span
                  className="process__number"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

              </div>

              {/* Step Information */}

              <div className="process__step-content">

                <h3 className="process__step-title">
                  {step.title}
                </h3>

                <p className="process__description">
                  {step.description}
                </p>

              </div>

              {/* Technology Tags */}

              <div className="process__tags">

                {step.tags.map((tag) => (
                  <span
                    className="process__tag"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}

              </div>

              {/* Card Bottom */}

              <div
                className="process__step-bottom"
                aria-hidden="true"
              >

                <div className="process__progress">

                  <span />

                </div>

                <span className="process__arrow">

                  {index === processSteps.length - 1
                    ? "✓"
                    : "↗"}

                </span>

              </div>

            </li>
          ))}

        </ol>

        {/* =====================================
            CONTINUOUS IMPROVEMENT
        ====================================== */}

        <div
          className="process__footer"
          data-process-reveal
        >

          <div
            className="process__footer-line"
            aria-hidden="true"
          />

          <div className="process__footer-content">

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 7v5h-5" />
              <path d="M4 17v-5h5" />
              <path d="M6 8a7 7 0 0 1 12-2l2 6" />
              <path d="M18 16a7 7 0 0 1-12 2l-2-6" />
            </svg>

            <span>
              Continuous Learning. Continuous Improvement.
            </span>

          </div>

          <div
            className="process__footer-line"
            aria-hidden="true"
          />

        </div>

      </div>
    </section>
  );
}