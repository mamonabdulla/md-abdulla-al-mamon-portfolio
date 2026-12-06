
"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    section.classList.add("about--reveal-ready");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("about--visible");
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about__container">

        {/* Left Side — Heading */}
        <div className="about__heading">

          <p className="about__eyebrow">
            <span className="about__eyebrow-line" />
            01 / A LITTLE ABOUT ME
          </p>

          <h2
            className="about__title"
            id="about-title"
          >
            Curiosity drives me.
            <br />
            <span className="about__title-accent">
              Engineering grounds me.
            </span>
          </h2>

          <div className="about__title-line" />

        </div>

        {/* Right Side — Introduction */}
        <div className="about__content">

          <p className="about__intro">
            I’m a Computer Science graduate passionate about
            software engineering and solving real-world problems.
          </p>

          <p className="about__description">
            I enjoy working across the full stack — from the first
            interface sketch to the APIs and databases behind it.
            My focus is simple: build useful things, understand
            the details, and keep learning.
          </p>

          {/* Core Values */}
          <div className="about__values">

            <span className="about__value">
              Thoughtful design
            </span>

            <span className="about__value">
              Practical solutions
            </span>

            <span className="about__value">
              Continuous learning
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
