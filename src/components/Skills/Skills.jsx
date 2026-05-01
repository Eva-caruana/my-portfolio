import "./Skills.css";
import skills from "../../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <div className="section-header">
          <span className="section-num">02</span>
          <p className="section-label">Compétences</p>
          <h2 className="section-title">Stack technique</h2>
          <div className="section-separator"></div>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="skills-group">
              <h3 className="skills-category">{group.category}</h3>
              <div className="skills-tags">
                {group.items.map((item) => (
                  <span key={item} className="skills-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
