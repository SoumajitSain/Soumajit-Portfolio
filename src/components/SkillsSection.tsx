import { portfolioData } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="pf-section">
      <span className="pf-tag">// 02. Technical Stack</span>
      <h2 className="pf-heading">
        Tools, Languages & <span>Frameworks</span>
      </h2>

      <div className="pf-grid-3">
        {portfolioData.skillCategories.map((group) => (
          <div key={group.title} className="pf-card">
            <h3 style={{ fontSize: "1.1rem", marginBottom: "6px" }}>{group.title}</h3>
            <div className="pf-pills">
              {group.items.map((skill) => (
                <span key={skill} className="pf-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}