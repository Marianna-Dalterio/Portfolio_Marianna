import profilePhoto from "../assets/foto_profilo-removebg-preview.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <p className="hero-greeting">Ciao, sono</p>
            <h1 className="hero-name">Marianna D'Alterio</h1>
            <div className="hero-divider"></div>
            <p className="hero-title">Junior Full-Stack Web Developer</p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-outline-light me-3">
                Guarda i miei progetti
              </a>
              <a href="#contact" className="btn btn-outline-light">
                Contattami
              </a>
            </div>
          </div>

          <div className="col-lg-6 text-center mt-4 mt-lg-0 align-self-end">
            <img
              src={profilePhoto}
              alt="Marianna Dalterio"
              className="hero-photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
