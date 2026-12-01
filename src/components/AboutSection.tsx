import { portfolioData } from "../data/portfolioData";

export default function AboutSection() {
  const { profile, education } = portfolioData;

  return (
    <section id="about" className="pf-section">
      <span className="pf-tag">// 01. About Me</span>
      <h2 className="pf-heading">
        Engineering Code With <span>Purpose</span>
      </h2>

      <div className="pf-grid-2">
        <div className="pf-card">
          <h3 style={{ marginBottom: "12px", fontSize: "1.2rem" }}>Who I Am</h3>
          <p style={{ color: "#d4d4d4", lineHeight: 1.7, marginBottom: "14px" }}>
            {profile.roleSummary}
          </p>
          <p style={{ color: "#a3a3a3", lineHeight: 1.7 }}>{profile.bio}</p>
        </div>

        <div className="pf-card">
          <h3 style={{ marginBottom: "12px", fontSize: "1.2rem" }}>Current Academic Track</h3>
          <p style={{ color: "#ff5a1f", fontWeight: 600, marginBottom: "6px" }}>
            {education.degree}
          </p>
          <p style={{ color: "#e5e5e5", marginBottom: "6px" }}>{education.institution}</p>
          <p style={{ color: "#a3a3a3", fontSize: "0.9rem" }}>{education.period}</p>
        </div>
      </div>
    </section>
  );
}