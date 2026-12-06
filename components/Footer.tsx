export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">

        {/* Footer Top */}
        <div className="footer__top">

          {/* Brand */}
          <a href="#home" className="footer__brand">
            MAMON.
          </a>

          {/* Brand Statement */}
          <p className="footer__tagline">
            Thoughtful interfaces. Reliable engineering.
          </p>

          {/* Back to Top */}
          <a
            href="#"
            className="footer__back-to-top"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>

        </div>

        {/* Copyright */}
        <div className="footer__bottom">

          <p className="footer__copyright">
            © 2026 MD. ABDULLA AL MAMON
            · Software Engineer | Full-Stack Developer
          </p>

        </div>

      </div>
    </footer>
  );
}