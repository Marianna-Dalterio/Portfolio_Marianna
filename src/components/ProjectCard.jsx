import { projects } from "../data/projects";
import "./Projects.css";

export default function ProjectCard() {
  return (
    <>
      {projects.map((project) => (
        <div className="col-lg-6 col-md-6" key={project.id}>
          <div className="card project-card h-100">
            <div className="card-body">
              <h5 className="card-title">{project.title}</h5>
              <p className="card-text">{project.description}</p>
              <div className="stack-badges">
                {project.stack.map((tech) => (
                  <span className="badge" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="card-footer project-links">
              <a href={project.repoBackend} target="_blank" rel="noreferrer">
                Backend →
              </a>
              <a href={project.repoFrontend} target="_blank" rel="noreferrer">
                Frontend →
              </a>
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
