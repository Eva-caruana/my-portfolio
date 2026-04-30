import "./Projects.css";
import ProjectCard from "../ProjectCard/ProjectCard";
import projects from "../../data/projects";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">03</span>
          <p className="section-label">Projets</p>
          <h2 className="section-title">Réalisations</h2>
          <div className="section-separator"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
