
const expertiseGroups = [
  {
    number: "01",
    title: "Frontend engineering",
    technologies: [
      { name: "React.js", icon: "⚛" },
      { name: "Next.js", icon: "N" },
      { name: "TypeScript", icon: "TS" },
      { name: "JavaScript", icon: "JS" },
      { name: "Tailwind CSS", icon: "≈" },
    ],
  },
  {
    number: "02",
    title: "Backend & APIs",
    technologies: [
      { name: "Node.js", icon: "N" },
      { name: "Express.js", icon: "ex" },
      { name: "NestJS", icon: "N" },
      { name: "REST APIs", icon: "↔" },
      { name: "JWT", icon: "{}" },
    ],
  },
  {
    number: "03",
    title: "Data & storage",
    technologies: [
      { name: "PostgreSQL", icon: "PG" },
      { name: "MySQL", icon: "SQL" },
      { name: "TypeORM", icon: "DB" },
    ],
  },
  {
    number: "04",
    title: "Tools & collaboration",
    technologies: [
      { name: "Git", icon: "⑂" },
      { name: "GitHub", icon: "GH" },
      { name: "Postman", icon: "↗" },
      { name: "AI-assisted development", icon: "✧" },
    ],
  },
];

export default function Expertise() {
  return (
    <section
      className="expertise"
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div className="expertise__container">
        <p className="expertise__eyebrow">
          02 / TECHNICAL TOOLKIT
        </p>

        <div className="expertise__header">
          <h2
            className="expertise__title"
            id="expertise-title"
          >
            The right tools.
            <br />
            The right foundations.
          </h2>

          <p className="expertise__description">
            A connected toolkit for building complete web
            experiences, from interface to infrastructure.
          </p>
        </div>

        <div className="expertise__grid">
          {expertiseGroups.map((group) => (
            <article
              className="expertise__card"
              key={group.number}
            >
              <div className="expertise__card-header">
                <span className="expertise__card-number">
                  {group.number}
                </span>

                <h3 className="expertise__card-title">
                  {group.title}
                </h3>
              </div>

              <div className="expertise__technologies">
                {group.technologies.map((technology) => (
                  <div
                    className="expertise__technology"
                    key={technology.name}
                  >
                    <span
                      className="expertise__technology-icon"
                      aria-hidden="true"
                    >
                      {technology.icon}
                    </span>

                    <span className="expertise__technology-name">
                      {technology.name}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
