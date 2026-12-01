import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="pf-section">
      <span className="pf-tag">// 03. Selected Work</span>
      <h2 className="pf-heading">
        Featured <span>Projects</span>
      </h2>

      <div className="pf-grid-3">
        {portfolioData.projects.map((project, index) => (
          <article
            key={project.title}
            className="pf-card"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <span className="pf-tag" style={{ marginBottom: "8px" }}>
              0{index + 1} / PROJECT
            </span>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>
              {project.title}
            </h3>

            <ul
              style={{
                paddingLeft: "18px",
                color: "#d4d4d4",
                lineHeight: 1.6,
                marginBottom: "18px",
                flex: 1,
              }}
            >
              {project.highlights.map((point) => (
                <li key={point} style={{ marginBottom: "8px" }}>
                  {point}
                </li>
              ))}
            </ul>

            <div className="pf-pills">
              {project.stack.map((tech) => (
                <span key={tech} className="pf-pill">
                  {tech}
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <div style={{ marginTop: "18px" }}>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-btn-secondary"
                  style={{ padding: "8px 14px", fontSize: "0.88rem" }}
                >
                  Visit GitHub Repo <ArrowUpRight size={15} />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}