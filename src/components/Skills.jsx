import { skills } from "../data/skills.js";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <p className="section-label">Tecnologie</p>
        <h2 className="section-title">Skills</h2>

        <div className="row g-4">
          {skills.map((skill) => (
            <div className="col-md-6 col-lg-3" key={skill.area}>
              <div className="card skill-card">
                <div className="card-body">
                  <h5 className="card-title">
                    {skill.icon} {skill.area}
                  </h5>
                  <div className="skill-icons">
                    {skill.technologies.map((tech) => (
                      <div className="skill-item" key={tech.name}>
                        <i className={tech.devicon}></i>
                        <span>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
