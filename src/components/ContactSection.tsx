import { Mail, Phone, MapPin, Code2, BriefcaseBusiness } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function ContactSection() {
  const { profile } = portfolioData;

  return (
    <section id="contact" className="pf-section">
      <span className="pf-tag">// 05. Get In Touch</span>
      <h2 className="pf-heading">
        Let&apos;s Create Something <span>Great.</span>
      </h2>

      <div className="pf-card">
        <p
          style={{
            color: "#d4d4d4",
            lineHeight: 1.7,
            marginBottom: "20px",
            maxWidth: "680px",
          }}
        >
          Open to software engineering internships, full-stack and Android
          development roles, hackathon teams, and technical collaborations.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <a href={`mailto:${profile.email}`} className="pf-btn-primary">
            <Mail size={17} /> {profile.email}
          </a>

          <a href={`tel:${profile.phone}`} className="pf-btn-secondary">
            <Phone size={17} /> {profile.phone}
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="pf-btn-secondary"
          >
            <Code2 size={17} /> Visit GitHub
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="pf-btn-secondary"
          >
            <BriefcaseBusiness size={17} /> Visit LinkedIn
          </a>
        </div>

        <p
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "#a3a3a3",
            fontSize: "0.9rem",
          }}
        >
          <MapPin size={15} /> {profile.name} • {profile.location}
        </p>
      </div>
    </section>
  );
}