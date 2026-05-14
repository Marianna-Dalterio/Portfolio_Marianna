import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        {/* Logo */}
        <a href="#hero" className="navbar-brand">
          {/* MD<span className="logo-dot">.</span> */}
          Marianna <span className="logo-dot">D'Alterio</span>
        </a>

        {/* Hamburger mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
          aria-expanded="false"
          aria-label="Apri menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center gap-3">
            <li className="nav-item">
              <a href="#about" className="nav-link">
                Chi sono
              </a>
            </li>
            <li className="nav-item">
              <a href="#study" className="nav-link">
                Studi
              </a>
            </li>
            <li className="nav-item">
              <a href="#skills" className="nav-link">
                Skills
              </a>
            </li>
            <li className="nav-item">
              <a href="#projects" className="nav-link">
                Progetti
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">
                Contatti
              </a>
            </li>
            <li className="nav-item">
              <a
                href="/marianna-dalterio-cv.pdf"
                download
                className="btn btn-outline-light btn-sm"
              >
                Scarica CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
