import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <a href="#hero" className="navbar-brand">
              MD<span className="logo-dot">.</span>
            </a>
          </div>

          <div className="col-lg-6 footer-links">
            <a
              href="https://github.com/Marianna-Dalterio"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-github"></i> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mariannadalterio/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-linkedin"></i> LinkedIn
            </a>
            <a href="/marianna-dalterio-cv.pdf" download>
              <i className="bi bi-download"></i> Scarica CV
            </a>
          </div>
        </div>

        <div className="footer-copy">
          <p>
            © {new Date().getFullYear()} Marianna D'Alterio — Tutti i diritti
            riservati
          </p>
        </div>
      </div>
    </footer>
  );
}
