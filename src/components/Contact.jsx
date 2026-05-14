import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <p className="section-label">Come contattarmi</p>
        <h2 className="section-title">Contatti</h2>

        <div className="contact-list">
          <a
            href="mailto:mariannadalterio00@gmail.com"
            className="contact-item"
          >
            <i className="bi bi-envelope"></i>
            <span>mariannadalterio00@gmail.com</span>
          </a>

          <a href="tel:+393313937432" className="contact-item">
            <i className="bi bi-telephone"></i>
            <span>+39 331 393 7432</span>
          </a>

          <a
            href="https://www.linkedin.com/in/mariannadalterio/"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <i className="bi bi-linkedin"></i>
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/Marianna-Dalterio"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <i className="bi bi-github"></i>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
