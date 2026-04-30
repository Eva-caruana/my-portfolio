import "./ProjectCard.css";

function ProjectCard({ project }) {
  const { number, title, description, stack, githubFront, githubBack, live, isGroup } =
    project;

  const hasBoth = githubFront && githubBack;

  return (
    <article className="project-card">
      <div className="project-card-inner">
        <div className="project-card-header">
          <span className="project-number">{number}</span>
          {isGroup && <span className="project-badge">Groupe</span>}
        </div>

        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        <div className="project-stack">
          {stack.map((tech) => (
            <span key={tech} className="project-tech">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-links">
          {hasBoth ? (
            <>
              <a href={githubFront} target="_blank" rel="noreferrer" className="project-link">
                Front
              </a>
              <a href={githubBack} target="_blank" rel="noreferrer" className="project-link">
                Back
              </a>
            </>
          ) : (
            githubFront && (
              <a href={githubFront} target="_blank" rel="noreferrer" className="project-link">
                GitHub
              </a>
            )
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="project-link-demo">
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
