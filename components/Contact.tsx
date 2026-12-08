
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

/* =========================================
   CONTACT COMPONENT
========================================= */

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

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
          section.classList.add("contact--visible");
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
      }
    );

    section.classList.add("contact--reveal-ready");
    observer.observe(section);

    return () => {
      observer.disconnect();

      section.classList.remove(
        "contact--reveal-ready",
        "contact--visible"
      );
    };
  }, []);

  /* =========================================
     CONTACT FORM SUBMISSION — BREVO API
  ========================================= */

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      topic: String(formData.get("topic") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setStatus(
        "Your message has been sent successfully! Thank you for reaching out."
      );

      form.reset();
    } catch (error) {
      console.error("Contact Form Error:", error);

      setStatus(
        error instanceof Error
          ? error.message
          : "Sorry, your message could not be sent. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact__container">

        {/* =====================================
            LEFT SIDE — CONTACT INFORMATION
        ====================================== */}

        <div className="contact__content">

          <p className="contact__eyebrow">
            <span
              className="contact__eyebrow-line"
              aria-hidden="true"
            />

            07 / START A CONVERSATION
          </p>

          <h2
            className="contact__title"
            id="contact-title"
          >
            Great Things Begin

            <br />

            <span className="contact__title-accent">
              With a Conversation.
            </span>
          </h2>

          <p className="contact__description">
            Have a project, a career opportunity, or an
            interesting challenge? Let&apos;s connect and
            build something meaningful.
          </p>

          {/* Availability Indicator */}

          <div className="contact__availability">
            <span
              className="contact__availability-dot"
              aria-hidden="true"
            />

            <span>
              Open to opportunities & collaborations
            </span>
          </div>

          {/* =====================================
              SOCIAL PROFILE LINKS
          ====================================== */}

          <div className="contact__connect">

            <p className="contact__connect-label">
              FIND ME ONLINE
            </p>

            <div className="contact__social-icons">

              {/* Gmail */}

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mamonabdulla7@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__icon-button"
                aria-label="Send email via Gmail"
                title="Gmail"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                  />

                  <path d="m3 7 9 6 9-6" />
                </svg>
              </a>

              {/* GitHub */}

              <a
                href="https://github.com/mamonabdulla"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__icon-button"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.72 10.72 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.21.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/mamonabdulla/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__icon-button"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.31 2 20.45 2ZM7.93 18.74H4.97V9.2h2.96v9.54ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.29 10.84h-2.96V14.1c0-1.11-.02-2.53-1.54-2.53-1.54 0-1.78 1.21-1.78 2.45v4.72H9.5V9.2h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.56 1.98 3.56 4.55v5.23Z" />
                </svg>
              </a>

            </div>

          </div>

          {/* Contact Closing Statement */}

          <div className="contact__closing">
            <span
              className="contact__closing-line"
              aria-hidden="true"
            />

            Ideas. Opportunities. Meaningful Connections.
          </div>

        </div>

        {/* =====================================
            RIGHT SIDE — CONTACT FORM
        ====================================== */}

        <div className="contact__form-card">

          {/* Form Header */}

          <div className="contact__form-header">

            <div className="contact__form-icon">
              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-5A8.5 8.5 0 1 1 21 11.5Z" />

                <path d="M8 10h8" />

                <path d="M8 14h5" />
              </svg>
            </div>

            <div className="contact__form-heading">

              <h3 className="contact__form-title">
                Send me a message
              </h3>

              <p className="contact__form-subtitle">
                Tell me what you have in mind.
              </p>

            </div>

          </div>

          <form
            className="contact__form"
            onSubmit={handleSubmit}
          >

            {/* Name and Email */}

            <div className="contact__form-row">

              <div className="contact__field">

                <label htmlFor="contact-name">
                  Your name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Full name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="contact__field">

                <label htmlFor="contact-email">
                  Email address
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                />

              </div>

            </div>

            {/* Topic Selection */}

            <div className="contact__field">

              <label htmlFor="contact-topic">
                I&apos;m reaching out about
              </label>

              <div className="contact__select-wrapper">

                <select
                  id="contact-topic"
                  name="topic"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select a topic
                  </option>

                  <option value="job-opportunity">
                    Job Opportunity
                  </option>

                  <option value="project-collaboration">
                    Project Collaboration
                  </option>

                  <option value="freelance-work">
                    Freelance Work
                  </option>

                  <option value="technical-discussion">
                    Technical Discussion
                  </option>

                  <option value="other">
                    Other
                  </option>

                </select>

                <svg
                  className="contact__select-arrow"
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>

              </div>

            </div>

            {/* Message Field */}

            <div className="contact__field">

              <label htmlFor="contact-message">
                Your message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Let's talk about your ideas..."
                rows={5}
                maxLength={3000}
                required
              />

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="contact__submit"
              disabled={isSending}
            >

              <span className="contact__submit-content">

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />

                  <path d="M22 2 11 13" />
                </svg>

                {isSending ? "Sending..." : "Send Message"}

              </span>

              <span
                className="contact__submit-arrow"
                aria-hidden="true"
              >
                ↗
              </span>

            </button>

            {/* Form Status */}

            {status && (
              <p
                className="contact__status"
                role="status"
              >
                {status}
              </p>
            )}

            {/* Form Information */}

            <div className="contact__form-note">

              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />

                <path d="M12 11v5" />

                <path d="M12 8h.01" />
              </svg>

              <span>
                Your message will be sent directly to my inbox.
              </span>

            </div>

          </form>

        </div>

      </div>
    </section>
  );
}
