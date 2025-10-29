import React from "react";

// Props:
// - visible: boolean
// - sectionKey: string (one of: contact, summary, experience, education, skills)
// - data: the value for that section from resume.json
// - onClose: callback
export const ResumePanel = ({ visible, sectionKey, data, onClose }) => {
  if (!visible || !sectionKey) return null;

  const renderSection = () => {
    const s = sectionKey;
    if (s === "contact") return (
      <div>
        <h3>Contact</h3>
        <p>{data.name}</p>
        <p>{data.email}</p>
        <p>{data.location}</p>
      </div>
    );

    if (s === "summary") return (
      <div>
        <h3>Summary</h3>
        <p>{data}</p>
      </div>
    );

    if (s === "experience") return (
      <div>
        <h3>Experience</h3>
        {data && data.map((job, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{job.title} — {job.company}</strong>
            <div style={{ fontSize: 12 }}>{job.dates}</div>
            <ul>
              {job.bullets && job.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    );

    if (s === "education") return (
      <div>
        <h3>Education</h3>
        {data && data.map((ed, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{ed.school}</strong>
            <div>{ed.degree} — {ed.dates}</div>
          </div>
        ))}
      </div>
    );

    if (s === "skills") return (
      <div>
        <h3>Skills</h3>
        <div>{Array.isArray(data) ? data.join(", ") : data}</div>
      </div>
    );

    if (s === "personal_projects") return (
      <div>
        <h3>Personal Projects</h3>
        {data && data.map((p, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{p.title}</strong>
            <div style={{ fontSize: 12 }}>{p.tools}</div>
            <div>{p.description}</div>
          </div>
        ))}
      </div>
    );

    if (s === "professional_projects") return (
      <div>
        <h3>Professional Projects</h3>
        {data && data.map((p, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <strong>{p.title}</strong>
            <div style={{ fontSize: 12 }}>{p.client_summary || ''}</div>
            <ul>
              {p.details && p.details.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    );

    return null;
  };

  return (
    <div style={{
      position: "absolute",
      left: 40,
      top: 40,
      width: 360,
      maxHeight: 520,
      overflow: "auto",
      background: "rgba(255,255,255,0.95)",
      border: "2px solid #222",
      padding: 16,
      zIndex: 9999,
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
    }}>
      <button onClick={onClose} style={{ float: "right" }}>Close</button>
      {renderSection()}
    </div>
  );
};

export default ResumePanel;
