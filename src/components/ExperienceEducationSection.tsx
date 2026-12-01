import { portfolioData } from "../data/portfolioData";

export default function ExperienceEducationSection() {
  const { experience, certifications } = portfolioData;

  return (
    <section id="experience" className="pf-section">
      <span className="pf-tag">// 04. Experience & Credentials</span>
      <h2 className="pf-heading">
        Internship & <span>Certifications</span>
      </h2>

      <div className="pf-grid-2" style={{ marginBottom: "28px" }}>
        {experience.map((item) => (
          <div key={item.role} className="pf-card" style={{ gridColumn: "1 / -1" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "10px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.3rem", color: "#ffffff" }}>{item.role}</h3>
                <p style={{ color: "#ff5a1f", fontWeight: 500 }}>{item.organization}</p>
              </div>
              <span className="pf-pill">{item.period}</span>
            </div>

            <ul style={{ paddingLeft: "18px", color: "#d4d4d4", lineHeight: 1.65 }}>
              {item.highlights.map((bullet) => (
                <li key={bullet} style={{ marginBottom: "6px" }}>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: "1.2rem", marginBottom: "16px" }}>Certifications</h3>
      <div className="pf-grid-2">
        {certifications.map((cert) => (
          <div key={cert.title} className="pf-card">
            <p style={{ fontWeight: 600, color: "#ffffff", marginBottom: "4px" }}>{cert.title}</p>
            <p style={{ color: "#a3a3a3", fontSize: "0.92rem" }}>{cert.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}