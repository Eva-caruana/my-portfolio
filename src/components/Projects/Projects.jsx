import { useRef } from "react";
import "./Projects.css";
import ProjectCard from "../ProjectCard/ProjectCard";
import projects from "../../data/projects";

// Projects does a loop on projects and display projectCard

const Projects = () => {
  // useRef pointe directement sur l'élément DOM de la grille
  // sans déclencher de re-rendu contrairement à useState
  const gridRef = useRef(null);

  // scrollBy déplace le scroll du container d'un montant en pixels
  // "smooth" rend le défilement animé
  const scrollLeft = () => {
    gridRef.current.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    gridRef.current.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">03</span>
          <p className="section-label">Projets</p>
          <h2 className="section-title">Réalisations</h2>
          <div className="section-separator"></div>
        </div>

        {/* Wrapper relatif pour positionner les boutons sur les côtés */}
        <div className="projects-scroll-wrapper">
          <button onClick={scrollLeft} className="scroll-btn scroll-btn-left">
            &#8249;
          </button>

          {/* ref={gridRef} attache le pointeur à cette div */}
          <div className="projects-grid" ref={gridRef}>
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <button onClick={scrollRight} className="scroll-btn scroll-btn-right">
            &#8250;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
