import "./ProjectCard.css";

// ProjectCard receive a project from Projects and display it

const ProjectCard = ({ project }) => {
  //ex without destructuring
  // const title = project.title;
  // const description = project.description;
  // const stack = project.stack;

  //desctructuring to get info from file projet.js
  const { title, description, stack, githubFront, githubBack, live } = project;

  const hasBoth = githubFront && githubBack;

  return (
    <article className="project-card">
      <div className="project-card-inner">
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
          {/* If has both display 2 links  */}
          {hasBoth ? (
            <>
              <a
                href={githubFront}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Front
              </a>
              <a
                href={githubBack}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Back
              </a>
            </>
          ) : (
            //otherwise dosplay github link
            githubFront && (
              <a
                href={githubFront}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub
              </a>
            )
          )}
          {/* if has demo display button  */}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="project-link-demo"
            >
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
