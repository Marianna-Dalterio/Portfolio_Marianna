import ProjectCard from "./ProjectCard";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <p className="section-label">Cosa ho costruito</p>
        <h2 className="section-title">Progetti</h2>
        <div className="row g-4">
          <ProjectCard />
        </div>
      </div>
    </section>
  );
}
