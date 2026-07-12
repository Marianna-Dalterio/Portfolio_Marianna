import { useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="container" style={{ padding: "100px 0" }}>
        <p>Progetto non trovato.</p>
      </div>
    );
  }

  return (
    <section className="project-detail">
      <div className="container">
        {/* Titolo */}

        {/* Descrizione */}

        {/* Stack —  come nelle card */}

        {/* Link repo backend e frontend */}

        {/* Bottone per tornare indietro — useNavigate o semplice <a href="/"> */}
      </div>
    </section>
  );
}
