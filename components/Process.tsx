const processSteps = [
  {
    number: "01",
    title: "Planning",
    description: "Clarify the problem, users and scope.",
  },
  {
    number: "02",
    title: "Architecture",
    description: "Map the system and its connections.",
  },
  {
    number: "03",
    title: "Development",
    description: "Build with care, one layer at a time.",
  },
  {
    number: "04",
    title: "API Testing",
    description: "Check requests, responses and edge cases.",
  },
  {
    number: "05",
    title: "Debugging",
    description: "Find the cause. Refine the solution.",
  },
  {
    number: "06",
    title: "Deployment",
    description: "Prepare, release and keep improving.",
  },
];

export default function Process() {
  return (
    <section
      className="process"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="process__container">

        {/* Section Label */}
        <p className="process__eyebrow">
          05 / HOW I WORK
        </p>

        {/* Section Heading */}
        <h2
          className="process__title"
          id="process-title"
        >
          Good software starts
          <br />
          with a clear process.
        </h2>

        {/* Development Process */}
        <ol className="process__grid">

          {processSteps.map((step, index) => (
            <li
              className="process__step"
              key={step.number}
            >

              {/* Step Number and Arrow */}
              <div className="process__step-header">

                <span className="process__number">
                  {step.number}
                </span>

                <span
                  className="process__arrow"
                  aria-hidden="true"
                >
                  {index === processSteps.length - 1
                    ? "✓"
                    : "→"}
                </span>

              </div>

              {/* Step Title */}
              <h3 className="process__step-title">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="process__description">
                {step.description}
              </p>

            </li>
          ))}

        </ol>

      </div>
    </section>
  );
}