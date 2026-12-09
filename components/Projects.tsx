
import fs from "node:fs";
import path from "node:path";
import ProjectGallery from "@/components/ProjectGallery";

/* =========================================
   AUTOMATIC PROJECT IMAGE DETECTION
========================================= */

function getProjectImages(folder: string): string[] {
  const directory = path.join(
    process.cwd(),
    "public",
    "images",
    "projects",
    folder
  );

  if (!fs.existsSync(directory)) {
    return [];
  }

  const supportedExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
  ];

  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter(
      (file) =>
        file.isFile() &&
        supportedExtensions.includes(
          path.extname(file.name).toLowerCase()
        )
    )
    .map((file) => file.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    )
    .map(
      (file) =>
        `/images/projects/${folder}/${encodeURIComponent(file)}`
    );
}

/* =========================================
   PROJECT INFORMATION
========================================= */

const projects = [
  /* =======================================
     PROJECT 01 — STUDENT MANAGEMENT PORTAL
  ======================================= */

  {
    number: "01",
    category: "INTERNAL PLATFORM / BUSINESS SYSTEM",
    title: "Student Management Portal",

    description:
      "An internal student management system designed to support organized workflows, operational efficiency and centralized information.",

    technologies: [
      "Next.js",
      "Node.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "RBAC",
      "TypeScript",
      "Postman APIs",
      "TypeORM",
    ],

    previewBrand: "WORKSPACE",
    theme: "blue",

    imageFolder: "business-portal",

    liveUrl:
      "https://skyhub-website-frontend.vercel.app/admin/login",

    githubUrl: "",

    frontendGithubUrl:
      "https://github.com/mamonabdulla/skyhub-website-frontend",

    backendGithubUrl:
      "https://github.com/mamonabdulla/skyhub-website-backend",

    demoCredentials: {
      email: "mamonabdulla7@gmail.com",
      password: "Skyhub@@@123@",
    },

    context:
      "An internal platform designed for business operations.",

    contribution:
      "Frontend and backend development, authentication and API integration.",

    outcome:
      "A structured foundation for managing business workflows.",
  },

  /* =======================================
     PROJECT 02 — CORPORATE WEBSITE
  ======================================= */

  {
    number: "02",
    category: "WEB DEVELOPMENT / CORPORATE WEBSITE",
    title: "Corporate Website",

    description:
      "A professional digital presence for SkyHub Aviation, connecting business information with a clean, accessible web experience.",

    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
    ],

    previewBrand: "SKYHUB",
    theme: "green",

    imageFolder: "corporate-website",

    liveUrl:
      "https://skyhub-website-frontend.vercel.app/",

    githubUrl:
      "https://github.com/mamonabdulla/skyhub-website-frontend",

    demoCredentials: null,

    context:
      "A public-facing website that represents the business.",

    contribution:
      "Website development and responsive interface implementation.",

    outcome:
      "A structured, responsive and accessible digital experience.",
  },

  /* =======================================
     PROJECT 03 — AIR TICKETING COURSE
  ======================================= */

  {
    number: "03",
    category: "WEB DEVELOPMENT / LANDING PAGE",

    title: "Air Ticketing Course Landing Page",

    description:
      "A dedicated landing page for an air ticketing training course, designed to present course information through a clean, engaging and responsive user experience.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],

    previewBrand: "AIR TICKETING",
    theme: "neutral",

    imageFolder: "air-ticketing-course",

    liveUrl:
      "https://skyhub-air-ticketing-beta.vercel.app/",

    githubUrl:
      "https://github.com/mamonabdulla/skyhub-air-ticketing",

    demoCredentials: null,

    context:
      "A course-focused landing page designed to introduce training opportunities and communicate essential course information.",

    contribution:
      "Frontend development, responsive UI implementation and landing page structure.",

    outcome:
      "A focused digital experience for presenting an air ticketing training course.",
  },

  /* =======================================
     PROJECT 04 — VISA PROCESSING WEBSITE
  ======================================= */

  {
    number: "04",
    category: "WEB DEVELOPMENT / CORPORATE WEBSITE",

    title: "Visa Processing Course Landing Page",

    description:
      "A professional website for SkyHub Aviation's visa processing services, designed to present service information through a structured and responsive user experience.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],

    previewBrand: "VISA PROCESSING",
    theme: "neutral",

    imageFolder: "visa-processing",

    liveUrl:
      "https://skyhub-visa-processing-one.vercel.app/",

    githubUrl:
      "https://github.com/mamonabdulla/skyhub-visa-processing",

    demoCredentials: null,

    context:
      "A dedicated website for presenting visa processing services and relevant business information.",

    contribution:
      "Frontend development, reusable component implementation and responsive UI development.",

    outcome:
      "A structured digital presence for visa processing services.",
  },

  /* =======================================
     PROJECT 05 — FULL-STACK APPLICATIONS
  ======================================= */

  {
    number: "05",
    category:
      "SOFTWARE ENGINEERING / FULL-STACK DEVELOPMENT",

    title: "Full-Stack Applications",

    description:
      "A collection of web application development work connecting thoughtful interfaces, application logic, APIs and persistent data.",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "JWT",
      "RBAC",
    ],

    previewBrand: "DEVELOPMENT",
    theme: "neutral",

    imageFolder: "full-stack",

    liveUrl: "",
    githubUrl: "",

    demoCredentials: {
      email: "",
      password: "",
    },

    context:
      "End-to-end application development focused on practical problems.",

    contribution:
      "User interface development, API architecture and database integration.",

    outcome:
      "Reusable application structures and maintainable solutions.",
  },
];

/* =========================================
   PROJECTS COMPONENT
========================================= */

export default function Projects() {
  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects__container">

        {/* Section Label */}

        <p className="projects__eyebrow">
          04 / SELECTED WORK
        </p>

        {/* Section Header */}

        <div className="projects__header">

          <h2
            className="projects__title"
            id="projects-title"
          >
            My Corporate Projects
          </h2>

          <p className="projects__subtitle">
            A closer look at the work, the thinking,
            and the systems behind it.
          </p>

        </div>

        {/* Project List */}

        <div className="projects__list">

          {projects.map((project) => {
            const images = getProjectImages(
              project.imageFolder
            );

            const isDemoReady = Boolean(
              project.liveUrl &&
              project.demoCredentials?.email &&
              project.demoCredentials?.password
            );

            return (
              <article
                className="projects__card"
                key={project.number}
              >

                <div className="projects__main">

                  {/* LEFT SIDE — PROJECT PREVIEW */}

                  <div
                    className={`projects__visual projects__visual--${project.theme}`}
                  >

                    <p className="projects__preview-label">
                      {project.number} / PROJECT PREVIEW
                    </p>

                    <div className="projects__mockup">

                      <div className="projects__mockup-header">

                        <div className="projects__mockup-dots">
                          <span />
                          <span />
                          <span />
                        </div>

                        <span className="projects__mockup-caption">
                          {project.previewBrand}
                        </span>

                      </div>

                      <ProjectGallery
                        images={images}
                        title={project.title}
                      />

                    </div>

                  </div>

                  {/* RIGHT SIDE — PROJECT INFORMATION */}

                  <div className="projects__details">

                    <p className="projects__category">
                      {project.category}
                    </p>

                    <h3 className="projects__project-title">
                      {project.title}
                    </h3>

                    <p className="projects__description">
                      {project.description}
                    </p>

                    {/* Technology Stack */}

                    <p className="projects__stack-label">
                      TECHNOLOGIES / TOOLS
                    </p>

                    <div className="projects__technologies">

                      {project.technologies.map(
                        (technology) => (
                          <span
                            className="projects__technology"
                            key={technology}
                          >
                            {technology}
                          </span>
                        )
                      )}

                    </div>

                    {/* STANDARD PROJECT LINKS */}

                    {((project.liveUrl &&
                      !project.demoCredentials) ||
                      project.githubUrl ||
                      ("frontendGithubUrl" in project &&
                        project.frontendGithubUrl) ||
                      ("backendGithubUrl" in project &&
                        project.backendGithubUrl)) && (
                      <div className="projects__links">

                        {project.liveUrl &&
                          !project.demoCredentials && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Live Demo website ↗
                            </a>
                          )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            GitHub ↗
                          </a>
                        )}

                        {"frontendGithubUrl" in project &&
                          project.frontendGithubUrl && (
                            <a
                              href={project.frontendGithubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Frontend GitHub ↗
                            </a>
                          )}

                        {"backendGithubUrl" in project &&
                          project.backendGithubUrl && (
                            <a
                              href={project.backendGithubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Backend GitHub ↗
                            </a>
                          )}

                      </div>
                    )}

                    {/* PREMIUM DEMO ACCESS CARD */}

                    {project.demoCredentials && (
                      <div className="demo-access">

                        <div className="demo-access__header">

                          <div className="demo-access__header-icon">

                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <circle
                                cx="8"
                                cy="15"
                                r="5"
                              />

                              <path d="m11.5 11.5 9-9" />
                              <path d="m17 6 3 3" />
                              <path d="m14 9 3 3" />

                            </svg>

                          </div>

                          <div className="demo-access__heading">

                            <h4 className="demo-access__title">
                              Demo Access
                            </h4>

                            <p className="demo-access__subtitle">
                              Explore the platform using
                              the credentials below.
                            </p>

                          </div>

                          <span className="demo-access__badge">

                            <span />

                            {isDemoReady
                              ? "LIVE DEMO"
                              : "COMING SOON"}

                          </span>

                        </div>

                        {/* DEMO CREDENTIALS */}

                        <div className="demo-access__credentials">

                          <div className="demo-access__field">

                            <span className="demo-access__label">
                              EMAIL ADDRESS
                            </span>

                            <div className="demo-access__value-row">

                              <svg
                                width="17"
                                height="17"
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
                                  height="14"
                                  rx="2"
                                />

                                <path d="m3 7 9 6 9-6" />

                              </svg>

                              <span className="demo-access__value">

                                {project.demoCredentials.email ||
                                  "Coming soon"}

                              </span>

                            </div>

                          </div>

                          <div className="demo-access__field">

                            <span className="demo-access__label">
                              PASSWORD
                            </span>

                            {project.demoCredentials.password ? (

                              <details className="demo-access__password">

                                <summary className="demo-access__password-toggle">

                                  <span className="demo-access__password-hidden">
                                    ••••••••••••
                                  </span>

                                  <span className="demo-access__password-visible">
                                    {project.demoCredentials.password}
                                  </span>

                                  <span className="demo-access__show-label">
                                    Show
                                  </span>

                                  <span className="demo-access__hide-label">
                                    Hide
                                  </span>

                                </summary>

                              </details>

                            ) : (

                              <span className="demo-access__value">
                                Coming soon
                              </span>

                            )}

                          </div>

                        </div>

                        {/* LAUNCH LIVE DEMO */}

                        {project.liveUrl ? (

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="demo-access__launch"
                          >

                            <span className="demo-access__launch-content">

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
                                <rect
                                  x="3"
                                  y="4"
                                  width="18"
                                  height="13"
                                  rx="2"
                                />

                                <path d="M8 21h8" />
                                <path d="M12 17v4" />

                              </svg>

                              Launch Live Demo

                            </span>

                            <svg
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
                              <path d="M7 17 17 7" />
                              <path d="M7 7h10v10" />

                            </svg>

                          </a>

                        ) : (

                          <button
                            type="button"
                            className="demo-access__launch demo-access__launch--disabled"
                            disabled
                          >

                            <span className="demo-access__launch-content">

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
                                <rect
                                  x="3"
                                  y="4"
                                  width="18"
                                  height="13"
                                  rx="2"
                                />

                                <path d="M8 21h8" />
                                <path d="M12 17v4" />

                              </svg>

                              Live Demo Coming Soon

                            </span>

                          </button>

                        )}

                        {/* DEMO ACCESS INFORMATION */}

                        <div className="demo-access__note">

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
                            <circle
                              cx="12"
                              cy="12"
                              r="9"
                            />

                            <path d="M12 11v5" />
                            <path d="M12 8h.01" />

                          </svg>

                          <span>

                            {isDemoReady
                              ? "Demo access is provided for portfolio review."
                              : "Demo access information will be updated soon."}

                          </span>

                        </div>

                      </div>
                    )}

                    {/* STANDARD PROJECT NOTE */}

                    {!project.demoCredentials && (
                      <p className="projects__note">
                        Project details and links will
                        be updated where applicable.
                      </p>
                    )}

                  </div>

                </div>

                {/* BOTTOM PROJECT INFORMATION */}

                <div className="projects__summary">

                  <div className="projects__summary-item">

                    <h4>THE CONTEXT</h4>

                    <p>{project.context}</p>

                  </div>

                  <div className="projects__summary-item">

                    <h4>MY CONTRIBUTION</h4>

                    <p>{project.contribution}</p>

                  </div>

                  <div className="projects__summary-item">

                    <h4>FEATURES &amp; OUTCOME</h4>

                    <p>{project.outcome}</p>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
