"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus(
      "Message delivery is not configured yet."
    );
  }

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact__container">

        {/* Left Side — Contact Information */}
        <div className="contact__content">

          <p className="contact__eyebrow">
            07 / START A CONVERSATION
          </p>

          <h2
            className="contact__title"
            id="contact-title"
          >
            Let&apos;s Build Something
            <br />
            Meaningful Together.
          </h2>

          <p className="contact__description">
            Have a project, an opportunity, or an interesting
            problem? I&apos;d love to hear about it.
          </p>

          {/* Contact & Social Icons */}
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

        {/* Right Side — Contact Form */}
        <div className="contact__form-card">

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
                  placeholder="Name"
                  autoComplete="name"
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
                  required
                />

              </div>

            </div>

            {/* Message Field */}
            <div className="contact__field">

              <label htmlFor="contact-message">
                What are you thinking?
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about your project..."
                rows={5}
                required
              />

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="contact__submit"
            >
              Send message
              <span aria-hidden="true">↗</span>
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

            <p className="contact__form-note">
              Message delivery will be enabled before launch.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}