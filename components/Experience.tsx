const responsibilities = [
  "Corporate website development",
  "Internal business portal development",
  "IT support for day-to-day operations",
];

export default function Experience() {
  return (
    <section
      className="experience"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience__container">

        {/* Section Label */}
        <p className="experience__eyebrow">
          03 / PROFESSIONAL EXPERIENCE
        </p>

        {/* Section Heading */}
        <h2
          className="experience__title"
          id="experience-title"
        >
          Where engineering meets
          <br />
          real business needs.
        </h2>

        {/* Experience Card */}
        <article className="experience__card">

          {/* Left Side — Company Information */}
          <div className="experience__company">

            <h3 className="experience__company-name">
              SkyHub Aviation Ltd.
            </h3>

            <p className="experience__duration">
              August 9, 2026–Present
            </p>

          </div>

          {/* Right Side — Professional Details */}
          <div className="experience__details">

            <h3 className="experience__role">
              IT Support Executive
            </h3>

            <p className="experience__specialization">
              IT Support &amp; Full-Stack Development
            </p>

            <p className="experience__description">
              Supporting technology operations while contributing
              to the development of the company website and
              internal business portal.
            </p>

            {/* Key Responsibilities */}
            <ul className="experience__responsibilities">

              {responsibilities.map((responsibility) => (
                <li
                  className="experience__responsibility"
                  key={responsibility}
                >
                  <span
                    className="experience__arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>

                  <span>{responsibility}</span>
                </li>
              ))}

            </ul>

            {/* Confidentiality Note */}
            <p className="experience__note">
              Internal systems are represented without confidential
              code or business data.
            </p>

          </div>

        </article>

      </div>
    </section>
  );
}