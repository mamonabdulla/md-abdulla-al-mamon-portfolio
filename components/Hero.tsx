"use client";

import Image from "next/image";

import { useEffect, useRef } from "react";

import type {
  PointerEvent as ReactPointerEvent,
} from "react";

export default function Hero() {
  const pendulumRef = useRef<HTMLDivElement>(null);

  const angleRef = useRef(0.12);
  const velocityRef = useRef(0);

  const draggingRef = useRef(false);

  const startXRef = useRef(0);
  const startAngleRef = useRef(0);

  const reducedMotionRef = useRef(false);

  /* =========================================
     LANYARD PHYSICS ANIMATION
  ========================================= */

  useEffect(() => {
    let frameId = 0;
    let lastTime = 0;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updateMotionPreference() {
      reducedMotionRef.current =
        motionPreference.matches;

      if (motionPreference.matches) {
        angleRef.current = 0;
        velocityRef.current = 0;

        if (pendulumRef.current) {
          pendulumRef.current.style.transform =
            "rotate(0rad)";
        }
      }
    }

    updateMotionPreference();

    motionPreference.addEventListener(
      "change",
      updateMotionPreference
    );

    function animate(time: number) {
      const delta = lastTime
        ? Math.min((time - lastTime) / 16.67, 2)
        : 1;

      lastTime = time;

      if (
        !draggingRef.current &&
        !reducedMotionRef.current
      ) {
        const gravity =
          -Math.sin(angleRef.current) * 0.009;

        velocityRef.current += gravity * delta;

        velocityRef.current *= Math.pow(
          0.982,
          delta
        );

        angleRef.current +=
          velocityRef.current * delta;

        if (
          Math.abs(angleRef.current) < 0.001 &&
          Math.abs(velocityRef.current) < 0.001
        ) {
          angleRef.current = 0;
          velocityRef.current = 0;
        }
      }

      if (pendulumRef.current) {
        pendulumRef.current.style.transform =
          `rotate(${angleRef.current}rad)`;
      }

      frameId = requestAnimationFrame(animate);
    }

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);

      motionPreference.removeEventListener(
        "change",
        updateMotionPreference
      );
    };
  }, []);

  /* =========================================
     POINTER / TOUCH INTERACTIONS
  ========================================= */

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    if (reducedMotionRef.current) return;

    if (event.button !== 0) return;

    draggingRef.current = true;

    startXRef.current = event.clientX;

    startAngleRef.current = angleRef.current;

    velocityRef.current = 0;

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    event.currentTarget.classList.add(
      "hero__lanyard--dragging"
    );
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    if (!draggingRef.current) return;

    const movement =
      event.clientX - startXRef.current;

    const nextAngle = Math.max(
      -0.85,
      Math.min(
        0.85,
        startAngleRef.current - movement / 240
      )
    );

    velocityRef.current = Math.max(
      -0.08,
      Math.min(
        0.08,
        (nextAngle - angleRef.current) * 0.4
      )
    );

    angleRef.current = nextAngle;
  }

  function handlePointerUp(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    draggingRef.current = false;

    event.currentTarget.classList.remove(
      "hero__lanyard--dragging"
    );

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  }

  function handlePointerEnter(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    if (
      event.pointerType !== "mouse" ||
      draggingRef.current ||
      reducedMotionRef.current
    ) {
      return;
    }

    velocityRef.current += 0.025;
  }

  function handleCardNudge() {
    if (reducedMotionRef.current) return;

    velocityRef.current += 0.035;
  }

  return (
    <section className="hero" id="home">
      <div className="hero__container">

        {/* Top Introduction */}
        <div className="hero__top">

          <span className="hero__category">
            PORTFOLIO / SOFTWARE ENGINEERING
          </span>

          <span className="hero__tagline">
            THOUGHTFULLY BUILT. PURPOSEFULLY ENGINEERED.
          </span>

        </div>

        {/* Main Hero Content */}
        <div className="hero__main">

          {/* Left Content */}
          <div className="hero__content">

            <p className="hero__name">
              MD. ABDULLA AL MAMON
            </p>

            <h1 className="hero__title">
              Building Digital
              <br />
              Experiences.
              <br />

              <span>
                Engineering
                <br />
                Real Solutions.
              </span>
            </h1>

            <p className="hero__designation">
              Software Engineer

              <span className="hero__separator">
                |
              </span>

              Full-Stack Developer
            </p>

            <p className="hero__description">
              I turn complex ideas into thoughtful, reliable web
              experiences — connecting clean interfaces with the
              engineering that makes them work.
            </p>

            {/* Action Buttons */}
            <div className="hero__actions">

              <a
                href="#projects"
                className="hero__primary-button"
              >
                Explore projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="hero__secondary-button"
              >
                Resume

                <span aria-hidden="true">
                  ↓
                </span>
              </a>

            </div>

            {/* Contact Link */}
            <div className="hero__contact">

              <span>
                Have an idea in mind?
              </span>

              <a href="#contact">
                Contact me ↗
              </a>

            </div>

          </div>

          {/* =====================================
              RIGHT SIDE — INTERACTIVE LANYARD
          ====================================== */}

          <div className="hero__visual">

            <div className="hero__lanyard-stage">

              {/* Background Decoration */}
              <div
                className="hero__lanyard-background"
                aria-hidden="true"
              />

              {/* Top Anchor */}
              <div
                className="hero__lanyard-anchor"
                aria-hidden="true"
              />

              {/* Interactive Hanging Assembly */}
              <div
                ref={pendulumRef}
                className="hero__lanyard"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onLostPointerCapture={handlePointerUp}
                onPointerEnter={handlePointerEnter}
                draggable={false}
              >

                {/* Lanyard Strap */}
                <div
                  className="hero__lanyard-strap"
                  aria-hidden="true"
                >

                  <span>
                    MAMON • SOFTWARE ENGINEER
                  </span>

                </div>

                {/* Metal Connector */}
                <div
                  className="hero__lanyard-connector"
                  aria-hidden="true"
                />

                {/* Developer ID Card */}
                <div className="hero__id-card">

                  {/* Card Slot */}
                  <div
                    className="hero__id-slot"
                    aria-hidden="true"
                  />

                  {/* Card Top */}
                  <div className="hero__id-header">

                    <span>
                      SOFTWARE ENGINEERING
                    </span>

                    <span>
                      2026
                    </span>

                  </div>

                  {/* Card Heading */}
                  <div className="hero__id-title">
                    DEVELOPER.
                  </div>

                  {/* Portrait Image */}
                  <div className="hero__id-portrait">

                    <Image
                      src="/images/portrait.jpeg"
                      alt="MD. Abdulla Al Mamon"
                      fill
                      preload
                      quality={90}
                      sizes="(max-width: 768px) 240px, 280px"
                      draggable={false}
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />

                    <span
                      className="hero__id-image-label"
                      aria-hidden="true"
                    >
                      &lt;/&gt;
                    </span>

                  </div>

                  {/* Personal Information */}
                  <div className="hero__id-information">

                    <p className="hero__id-name">
                      MD. ABDULLA AL MAMON
                    </p>

                    <p className="hero__id-role">
                      Full-Stack Developer
                    </p>

                  </div>

                  {/* Card Footer */}
                  <div className="hero__id-footer">

                    <span>
                      PORTFOLIO
                    </span>

                    <div
                      className="hero__id-barcode"
                      aria-hidden="true"
                    />

                  </div>

                </div>

              </div>

              {/* Interaction Hint */}
              <button
                type="button"
                className="hero__lanyard-hint"
                onClick={handleCardNudge}
                aria-label="Swing the developer card"
              >

                <span
                  className="hero__lanyard-hint-dot"
                  aria-hidden="true"
                />

                Drag or tap to interact

              </button>

            </div>

          </div>

        </div>

        {/* Bottom Information Bar */}
        <div className="hero__bottom">

          <span>Clean interfaces</span>

          <span>Reliable systems</span>

          <span>Real-world problem solving</span>

        </div>

      </div>
    </section>
  );
}