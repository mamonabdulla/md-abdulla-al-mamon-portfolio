export default function Education() {
  return (
    <section
      className="education"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="education__container">

        {/* Left Side — Section Heading */}
        <div className="education__heading">

          <p className="education__eyebrow">
            06 / EDUCATION
          </p>

          <h2
            className="education__title"
            id="education-title"
          >
            A foundation
            <br />
            for what’s next.
          </h2>

        </div>

        {/* Right Side — Academic Information */}
        <div className="education__details">

          <h3 className="education__degree">
            BSc in Computer Science
            <br />
            and Engineering
          </h3>

          <p className="education__institution">
            Institution name · Graduation year
          </p>

          <p className="education__description">
            Computer Science graduate with a continuing
            interest in software engineering, thoughtful
            systems and practical problem-solving.
          </p>

        </div>

      </div>
    </section>
  );
}