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
  {
    number: "01",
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

    liveUrl: "",
    githubUrl: "",

    demoCredentials: null,

    context:
      "A public-facing website that represents the business.",

    contribution:
      "Website development and responsive interface implementation.",

    outcome:
      "A structured, responsive and accessible digital experience.",
  },

  {
    number: "02",
    category: "INTERNAL PLATFORM / BUSINESS SYSTEM",
    title: "Business Management Portal",

    description:
      "An internal business management system designed to support organized workflows, operational efficiency and centralized information.",

    technologies: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "REST APIs",
      "JWT",
    ],

    previewBrand: "WORKSPACE",
    theme: "blue",

    imageFolder: "business-portal",

    liveUrl:
      "https://skyhub-website-frontend.vercel.app/admin/login",

    githubUrl: "",

    demoCredentials: {
      email: "",
      password: "",
    },

    context:
      "An internal platform designed for business operations.",

    contribution:
      "Frontend and backend development, authentication and API integration.",

    outcome:
      "A structured foundation for managing business workflows.",
  },

  {
    number: "03",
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
    ],

    previewBrand: "DEVELOPMENT",
    theme: "neutral",

    imageFolder: "full-stack",

    liveUrl: "",
    githubUrl: "",

    demoCredentials: null,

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
            Ideas made tangible.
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

            return (
              <article
                className="projects__card"
                key={project.number}
              >

                <div className="projects__main">

                  {/* Left Side — Project Preview */}

                  <div
                    className={`projects__visual projects__visual--${project.theme}`}
                  >

                    <p className="projects__preview-label">
                      {project.number} / PROJECT PREVIEW
                    </p>

                    <div className="projects__mockup">

                      {/* Browser Header */}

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

                      {/* Automatic Screenshot Gallery */}

                      <ProjectGallery
                        images={images}
                        title={project.title}
                      />

                    </div>

                  </div>

                  {/* Right Side — Project Information */}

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

                    {/* Project Links */}

                    {(project.liveUrl ||
                      project.githubUrl) && (
                      <div className="projects__links">

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {project.number === "02"
                              ? "Visit Live Demo / Admin Login ↗"
                              : "Live website ↗"}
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

                      </div>
                    )}

                    {/* Demo Credentials */}

                    {project.demoCredentials && (
                      <div className="projects__credentials">

                        <p className="projects__stack-label">
                          DEMO CREDENTIALS
                        </p>

                        <div className="projects__credential-item">
                          <span>Email</span>
                          <span>
                            {project.demoCredentials.email ||
                              "mamonabdulla7@gmail.com"}
                          </span>
                        </div>

                        <div className="projects__credential-item">
                          <span>Password</span>
                          <span>
                            {project.demoCredentials.password ||
                              "Skyhub@@@123@"}
                          </span>
                        </div>

                      </div>
                    )}

                    <p className="projects__note">
                      {project.number === "02"
                        ? "Demo access is provided for portfolio review."
                        : "Project details and links will be updated where applicable."}
                    </p>

                  </div>

                </div>

                {/* Bottom Project Information */}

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